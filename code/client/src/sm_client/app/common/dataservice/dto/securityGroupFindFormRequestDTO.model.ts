

export interface SecurityGroupFindFormRequestDTO {
     securityGroup?: string;
     securityDesc?: string;
     businessUnit?: string;
     approvalGroup?: string;
     toolType?: string;
     stockRoom?: string;
     loginId?: string;
     itarAllowFindPartForm?: string;
     itarAllowFindProcessForm?: string;
     allowDashboardConfig?: string;
     allowProprietaryAttachments?: string;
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
     allowFreeformToUser?: string;
}