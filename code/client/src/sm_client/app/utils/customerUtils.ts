import { map } from "rxjs";
import { CustomerRequestDTO } from "src/sm_client/app/common/dataservice/dto/customerRequestDTO.model";
import { isNullOrEmpty } from "./objectUtils";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CustomerResponseDTO } from "src/sm_client/app/common/dataservice/dto/customerResponseDTO.model";

export function populateCustomerName(record: any, angularDataService: AngularDataService): Promise<void> {
    if(record && angularDataService) {
        const promise = getCustomerName(record.customerNumber, record.businessUnit, angularDataService).then((customerName: string) => {
            record.customerName = customerName;
        }).catch((error) => {
            console.warn('Customer lookup failed:', error);
        }).finally(() => {
            delete record._customerNamePromise;
        });
        record._customerNamePromise = promise;
        return promise;
    }
    return Promise.resolve();
}

export function getCustomerName(customerNumber: string, businessUnit: string, angularDataService: AngularDataService): Promise<string> {
    if(isNullOrEmpty(customerNumber) || !angularDataService) {
       return Promise.resolve("");
    }
    let params: CustomerRequestDTO = {
        "customerNumber": customerNumber,
        "businessUnit":   businessUnit ?? angularDataService.getUser().getBusinessUnit();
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