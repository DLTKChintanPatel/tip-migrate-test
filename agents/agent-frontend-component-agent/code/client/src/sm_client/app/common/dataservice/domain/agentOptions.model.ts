import { TEmailOptions } from '../domain/tEmailOptions.model';
import { TEscalationOptions } from '../domain/tEscalationOptions.model';
import { TRIWarningOptions } from '../domain/tRIWarningOptions.model';
import { TPODetailOptions } from '../domain/tPODetailOptions.model';
import { TAutoSampOptions } from '../domain/tAutoSampOptions.model';
import { TRIRoutingsOptions } from '../domain/tRIRoutingsOptions.model';
import { TSRLetterDistributionOptions } from '../domain/tSRLetterDistributionOptions.model';
import { TSRMonthlyResultOptions } from '../domain/tSRMonthlyResultOptions.model';
import { TDpmResultsOptions } from '../domain/tDpmResultsOptions.model';
import { TLaborDataSyncOptions } from '../domain/tLaborDataSyncOptions.model';
import { InterfaceAgentOptions } from './interfaceAgentOptions.model';
export interface AgentOptions {

    interfaceAgentOptionsData?: InterfaceAgentOptions;
    tEmailOption?: TEmailOptions;
    tEscalationOptions?: TEscalationOptions;
    tRIWarningOptions?: TRIWarningOptions;
    tPODetailOptions?: TPODetailOptions;
    tAutoSampOptions?: TAutoSampOptions;
    tRIRoutingsOptions?: TRIRoutingsOptions;
    tSRLetterDistOptions?: TSRLetterDistributionOptions;
    tSRMnthRsltOptions?: TSRMonthlyResultOptions;
    tDPMOptions?: TDpmResultsOptions;
    tLaborDataSyncOptions?: TLaborDataSyncOptions;
}