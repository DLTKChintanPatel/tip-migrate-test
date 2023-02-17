import { SpRIDelivery } from '../domain/spRIDelivery.model';
import { SpRIQuality } from '../domain/spRIQuality.model';
import { SpPoDelivery } from '../domain/spPoDelivery.model';
import { SpNcRate } from '../domain/spNcRate.model';
import { SpCaRate } from '../domain/spCaRate.model';
import { SpQualitative } from '../domain/spQualitative.model';
export interface SpBlendRate {
    message?: string;
    riDelivery?: SpRIDelivery;
    riQuality?: SpRIQuality;
    poDelivery?: SpPoDelivery;
    ncRate?: SpNcRate;
    caRate?: SpCaRate;
    qualitativeRate?: SpQualitative;
}