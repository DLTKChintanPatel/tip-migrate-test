import { GtRrDetail } from '../domain/gtRrDetail.model';
import { GtRrResults } from '../domain/gtRrResults.model';
export interface GtRrDetailsResultsDTO extends GtRrDetail {
    trial?: GtRrResults[];
}