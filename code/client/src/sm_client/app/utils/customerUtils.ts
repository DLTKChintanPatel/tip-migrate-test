import { map } from "rxjs";
import { CustomerRequestDTO } from "../common/dataservice/dto/customerRequestDTO.model";
import { isNullOrEmpty } from "./objectUtils";
import { AngularDataService } from "../common/dataservice/angularDataService.service";
import { CustomerResponseDTO } from "../common/dataservice/dto/customerResponseDTO.model";

export function populateCustomerName(record: any, angularDataService: AngularDataService): void {
    if(record && angularDataService) {
        getCustomerName(record.customerNumber, record.businessUnit, angularDataService).then((customerName: string) => {
            record.customerName = customerName;
        }) 
    }
}

export function getCustomerName(customerNumber: string, businessUnit: string, angularDataService: AngularDataService): Promise<string> {
    if(isNullOrEmpty(customerNumber) || !angularDataService) {
       return Promise.resolve("");
    }
    let params: CustomerRequestDTO = {
        "customerNumber": customerNumber,
        "businessUnit":   businessUnit ?? angularDataService.getUser().getBusinessUnit()
    };
    return new Promise((resolve, reject) => {
        angularDataService.getCustomerData(params).pipe(map(response => response.body)).subscribe({
            next: (data: CustomerResponseDTO) => {
                resolve(data?.customer?.customerName || "");
            },
            error: (error) => {
                resolve("");
            }
        });
    });
}