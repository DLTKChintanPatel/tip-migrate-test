export interface PartNumberInfoRequestDTO {
    partNumberList?: string[];
    businessUnit?: string;
	loadOptions?: Map<string, string> | { [key: string]: string };
	requireTotalCount?: boolean;
}