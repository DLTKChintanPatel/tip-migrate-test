import { BaseInterface } from "./baseInterface.model";



export interface AcSecurityGroupDTO extends BaseInterface {
     acSecurityGroupPk?: number;
     securityGroup?: string;
     securityDesc?: string;
     businessUnit?: string;
     itarAllowFindPartForm?: string;
     itarAllowFindProcessForm?: string;
     allowDashboardConfig?: string;
     allowProprietaryAttachments?: string;
     allowDenyCaType?: string;
     allowDenyChType?: string;
     allowDenyDmType?: string;
     allowDenyNcType?: string;
     allowDenyAmType?: string;
     allowDenySprType?: string;
     allowEnterpriseIdChange?: string;
     allowToReprintSerialnum?: string;
     enablePartControl?: string;
     allowPartHoldRelease?: string;
     allowCombAccessToTooltypes?: string;
     RStatus?: string;
     allowWoCloseVerification?: string;
     allowAmUseCriteriaStatus?: string;
     allowGtUseCriteriaStatus?: string;
     allowIpUseCriteriaStatus?: string;
     allowRiUseCriteriaStatus?: string;
     allowViewArchive?: string;
     allowQueryLbuCodeMaint?: string;
     allowModifyAltOperation?: string;
     limitUserToCurrOp?: string;
     performSkillOverride?: string;
     allowAccessSupplierAudit?: string;
     allowAcAuditTrail?: string;
     allowAcLabelPrint?: string;
     allowFreeformToUser?: string;
     allowDenyApqType?: string;
     allowDenyFmeType?: string;
     allowDenyRskType?: string;
     denyAppAccess?: string;
     viewOnlySecurityGroup?: string;
     allowShowSqlForReport?: string;
     allowDenyCmType?: string;
}