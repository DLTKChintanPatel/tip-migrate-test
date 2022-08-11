import { Injectable } from '@angular/core';
import { DmPwadmin } from '../../common/dataservice/domain/dmPwadmin.model';
import { DmType } from '../../common/dataservice/domain/dmType.model';

@Injectable({
    providedIn: 'root',
  })
export class DocumentManagementDomain  {


    businessUnit: string;
    pwAdmin: DmPwadmin;
    sessionVariables: SessionVarType;

    constructor() {

    }

    setPwadmin(pwadmin: DmPwadmin) {
        this.pwAdmin = pwadmin;
    }

    getPwadmin() {
        return this.pwAdmin;
    }

    setSessionVariables(data: SessionVarType){
        this.sessionVariables = data;
    }

    getSessionVariables(){
        return this.sessionVariables;
    }

}

export interface SessionVarType {
    enable?: string,
    dmType?: string,
    type?: DmType,
    enableRev?: boolean,
    initalRev?: any,
    time?: string
}