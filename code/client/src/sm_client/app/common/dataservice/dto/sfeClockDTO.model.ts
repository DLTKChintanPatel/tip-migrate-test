import { SfeClock } from '../domain/sfeClock.model';
import { BaseDTO } from './baseDTO.model';

export interface SFEClockDTO extends BaseDTO {
    clock?: SfeClock;
}
