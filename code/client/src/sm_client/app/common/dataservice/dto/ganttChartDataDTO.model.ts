
export interface GanttChartDataDTO {
    id?: number;
    parentId?: number;
    start?: string;
    end?: string;
    task?: string;
    subTask?: string;
    percentage?: number;
    label?: string;
    color?: string;
}