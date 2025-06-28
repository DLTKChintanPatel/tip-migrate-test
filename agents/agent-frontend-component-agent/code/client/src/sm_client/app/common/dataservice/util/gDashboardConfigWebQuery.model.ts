import { QueryCriteria } from '../util/queryCriteria.model';
export interface GDashboardConfigWebQuery {
    conditions?: QueryCriteria[];
    columns?: number[];
    columnList?: number[];
    queryType?: string;
    aggregateFunction?: string;
    aggregateColumn?: string;
    aggregate?: string;
    executeBusinessUnit?: string;
    freeFormQuery?: string;
}