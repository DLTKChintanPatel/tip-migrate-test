import { BaseDTO } from '../dto/baseDTO.model';
export interface VersionInfoResponse extends BaseDTO {
    manifestVersion?: string;
    buildDate?: string;
    buildNumber?: string;
    archiverVersion?: string;
    builtBy?: string;
    tipQADBCompatibleVersion?: string;
    createdBy?: string;
    buildJDK?: string;
    clientGitHash?: string;
    ciBuildNumber?: string;
    canonicalHostName?: string;
    costpointViewVersion?: string;
}