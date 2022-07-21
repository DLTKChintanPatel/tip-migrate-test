import { BaseInterface } from "./baseInterface.model";


export interface AcIds extends BaseInterface {
      acIdsPk?: number;
      loginid?: string;
      dfltBusinessUnit?: string;
      firstname?: string;
      lastname?: string;
      email?: string;
      passwd?: string;
      passwordChgDate?: Date;
     passwdExpireDate?: Date;
      chgPwNextLogin?: string;
      inspStampId?: string;
      showStatus?: string;
      receiveAmEmail?: string;
      receiveCaEmail?: string;
      receiveNcEmail?: string;
      commentsMtsn?: number;
      RStatus?: string;
      phone?: string;
      failedLogins?: number;
      receiveChEmail?: string;
      loginidAlias?: string;
      receiveTmEmail?: string;
      lastLoggedInDate?: Date;
      dateModified?: Date;
      whoModified?: string;
      revision?: number;
      isTextRevised?: string;
      passwordChged?: string;
      personnelId?: string;
      phoneExtension?: string;
      firstInitial?: string;
      partBuyer?: string;
      partPlanner?: string;
      receiveDmEmail?: string;
      receiveSprEmail?: string;
      receiveRiEmail?: string;
      commentsText?: any;
      receiveGtEmail?: string;
      passwordSalt?: string;
      partEngineer?: string;
      mobilePhone?: string;
      attachmentGrpSignature?: number;
     receiveFmeEmail?: string;
     receiveRskEmail?: string;
     receiveCmEmail?: string;
     receiveApqEmail?: string;
     receiveSfeEmail?: string;

}