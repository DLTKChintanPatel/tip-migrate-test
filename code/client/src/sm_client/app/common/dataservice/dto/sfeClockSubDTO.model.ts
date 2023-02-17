import { SfeClock } from '../domain/sfeClock.model';
export interface SfeClockSubDTO extends SfeClock {
    firstname?: string;
    lastname?: string;
    fullName?: string;
    stepOrderDesc?: string;
}