import type { Logger } from '@nestjs/common';
import type { PasswordService, AuthPersistenceAdapter } from '@vyapti/auth';
import { GENERATED_AUTH_CONFIG } from '../auth.config';
import { GENERATED_AUTH_MESSAGES } from '../auth.constants';

type BootstrapGeneratedAdminArgs = {
    persistence: AuthPersistenceAdapter;
    passwordService: Pick<PasswordService, 'hashPassword'>;
    env: NodeJS.ProcessEnv;
    logger: Pick<Logger, 'log' | 'warn'>;
};

async function bootstrapGeneratedAdmin(
    args: BootstrapGeneratedAdminArgs,
): Promise<void> {
    const email = args.env[GENERATED_AUTH_CONFIG.BOOTSTRAP_EMAIL_ENV]
        ?.trim()
        .toLowerCase();
    const password = args.env[GENERATED_AUTH_CONFIG.BOOTSTRAP_PASSWORD_ENV];
    const version =
        args.env[
            GENERATED_AUTH_CONFIG.BOOTSTRAP_CREDENTIAL_VERSION_ENV
        ]?.trim();

    if (!email || !password || !version) {
        args.logger.warn(GENERATED_AUTH_MESSAGES.BOOTSTRAP_SKIPPED_MISSING_ENV);
        return;
    }

    const existing = await args.persistence.findUserByEmail({ email });

    if (existing?.bootstrapCredentialVersion === version) {
        args.logger.log(GENERATED_AUTH_MESSAGES.BOOTSTRAP_SKIPPED_EXISTS);
        return;
    }

    const passwordHash = await args.passwordService.hashPassword({ password });

    if (!existing) {
        await args.persistence.createUser({
            email,
            passwordHash,
            displayName: GENERATED_AUTH_CONFIG.BOOTSTRAP_DISPLAY_NAME,
            bootstrapCredentialVersion: version,
        });
        args.logger.log(GENERATED_AUTH_MESSAGES.BOOTSTRAP_SEEDED);
        return;
    }

    const updated = await args.persistence.updateStaffUser({
        userId: String(existing.id),
        passwordHash,
        bootstrapCredentialVersion: version,
    });
    if (!updated) {
        throw new Error('Failed to update bootstrap admin password');
    }

    await args.persistence.deleteRefreshTokensForUser({
        userId: String(existing.id),
    });
    args.logger.log(GENERATED_AUTH_MESSAGES.BOOTSTRAP_CREDENTIALS_UPDATED);
}

export { bootstrapGeneratedAdmin, type BootstrapGeneratedAdminArgs };
