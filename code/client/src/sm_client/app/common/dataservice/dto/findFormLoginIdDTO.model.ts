import { BaseInterface } from "../domain/baseInterface.model";

export interface FindFormLoginIdDTO extends BaseInterface {
    loginId?: string;
    firstName?: string;
    lastName?: string;
    deptNum?: string;
    inspStamp?: string;
    phone?: string;
    phoneExtension?: string;
    email?: string;
    partBuyer?: string;
    partPlanner?: string;
    businessUnit?: string;
    workShift?: string;
    personnelTitle?: string;
    departmentName?: string;
    receiveRiEmail?: string;
}