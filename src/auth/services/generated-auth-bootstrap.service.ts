import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import {
    AUTH_PERSISTENCE_ADAPTER,
    PasswordService,
    type AuthPersistenceAdapter,
} from '@vyapti/auth';
import { bootstrapGeneratedAdmin } from './bootstrap-generated-admin';

@Injectable()
class GeneratedAuthBootstrapService implements OnModuleInit {
    private readonly logger = new Logger(GeneratedAuthBootstrapService.name);

    constructor(
        @Inject(AUTH_PERSISTENCE_ADAPTER)
        private readonly persistence: AuthPersistenceAdapter,
        private readonly passwordService: PasswordService,
    ) {}

    onModuleInit(): Promise<void> {
        return bootstrapGeneratedAdmin({
            persistence: this.persistence,
            passwordService: this.passwordService,
            env: process.env,
            logger: this.logger,
        });
    }
}

export { GeneratedAuthBootstrapService };
