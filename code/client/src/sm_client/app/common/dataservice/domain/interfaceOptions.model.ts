import { SAPOptions } from '../domain/sAPOptions.model';
import { HostToQAOptions } from '../domain/hostToQAOptions.model';
import { DeltekToQAOptions } from '../domain/deltekToQAOptions.model';
import { QAToDeltekOptions } from '../domain/qAToDeltekOptions.model';
import { QAToOracleOptions } from './qAToOracleOptions.model';
export interface InterfaceOptions {
  
    tSAPOptionsData?: SAPOptions;
    tHostToQAOptionsData?: HostToQAOptions;
    tDeltekToQAOptionsData?: DeltekToQAOptions;
    tQAToDeltekOptionsData?: QAToDeltekOptions;
    tOracleToQAOptionsData?; OracleToQAOptions;
    tQAToOracleOptionsData?: QAToOracleOptions;
}