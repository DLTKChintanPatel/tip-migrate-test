import { SAPOptions } from '../domain/sAPOptions.model';
import { HostToQAOptions } from '../domain/hostToQAOptions.model';
import { DeltekToQAOptions } from '../domain/deltekToQAOptions.model';
import { QAToDeltekOptions } from '../domain/qAToDeltekOptions.model';
export interface InterfaceOptions {
   
    tSAPOptions?: SAPOptions;
    tHostToQAOptions?: HostToQAOptions;
    tDeltekToQAOptions?: DeltekToQAOptions;
    tQAToDeltekOptions?: QAToDeltekOptions;
}