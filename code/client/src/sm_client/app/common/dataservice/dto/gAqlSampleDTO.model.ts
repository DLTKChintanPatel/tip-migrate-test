import { GAqlSample } from '../domain/gAqlSample.model';
export interface GAqlSampleDTO extends GAqlSample {
    revisedBy?: string;
    dateRevised?: string;
}