import { SAPOptions } from '../domain/sAPOptions.model';
import { HostToQAOptions } from '../domain/hostToQAOptions.model';
import { DeltekToQAOptions } from '../domain/deltekToQAOptions.model';
import { QAToDeltekOptions } from '../domain/qAToDeltekOptions.model';
import { QAToOracleOptions } from './qAToOracleOptions.model';
import { OracleToQAOptions } from './oracleToQAOptions.model';
import { D365ToQAOptions } from './d365ToQAOptions.model';
import { QAToD365Options } from './qaToD365Options.model';
export interface InterfaceOptions {
  
    sapOptions?: SAPOptions;
    hostToQAOptions?: HostToQAOptions;
    deltekToQAOptions?: DeltekToQAOptions;
    qAToDeltekOptions?: QAToDeltekOptions;
    oracleToQAOptionsData?: OracleToQAOptions;
    qAToOracleOptions?: QAToOracleOptions;
    d365ToQAOptions?: D365ToQAOptions;
    qaToD365Options?: QAToD365Options
}