import { SAPOptions } from '../domain/sAPOptions.model';
import { HostToQAOptions } from '../domain/hostToQAOptions.model';
import { DeltekToQAOptions } from '../domain/deltekToQAOptions.model';
import { QAToDeltekOptions } from '../domain/qAToDeltekOptions.model';
import { QAToOracleOptions } from './qAToOracleOptions.model';
export interface InterfaceOptions {
  
    sapOptions?: SAPOptions;
    hostToQAOptions?: HostToQAOptions;
    deltekToQAOptions?: DeltekToQAOptions;
    qAToDeltekOptions?: QAToDeltekOptions;
    oracleToQAOptionsData?; OracleToQAOptions;
    qAToOracleOptions?: QAToOracleOptions;
}