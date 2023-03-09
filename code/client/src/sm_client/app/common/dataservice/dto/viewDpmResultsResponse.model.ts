import { GDpmResults } from '../domain/gDpmResults.model';
export interface ViewDpmResultsResponse extends GDpmResults {
    partGroup?: string;
    proprietary?: string;
    countryCode?: string;
}