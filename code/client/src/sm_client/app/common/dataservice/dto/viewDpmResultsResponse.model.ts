import { BaseInterface } from '../domain/baseInterface.model';
import { GDpmResults } from '../domain/gDpmResults.model';
export interface ViewDpmResultsResponse extends GDpmResults, BaseInterface {
    partGroup?: string;
    proprietary?: string;
    countryCode?: string;
}