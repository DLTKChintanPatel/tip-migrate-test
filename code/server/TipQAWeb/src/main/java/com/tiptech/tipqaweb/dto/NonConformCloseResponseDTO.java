package com.tiptech.tipqaweb.dto;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class NonConformCloseResponseDTO extends UserLoginResponseDTO {

    private String ncnumber;
    private long nonconformPk;
    private long ncsn;
    private String ncPn;
    private String ncStatus;
    private String ncWhoResp;
    private String ncSummary;
    private String ncInspector;
    private BigDecimal ncQtyNc;
    private BigDecimal ncLotQty;
    private BigDecimal ncQtyInsp;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private String ncCommodity;
    private String ncPartCriticality;
    private String ncLocation;
    private String workOrder;
    private String ncFactoryCode;
    private String ncProgramcode;
    private String highestLetter;
    private String businessUnit;
    private String whoModified;
    private Date dateModified;
    private Date nextEscDate;
    private String lastEscLoginid;
    private long revision;
    private String taskPlanComplete;
    private String ncLotControlled;
    private Long escsn;
    private String ncDeptResp;
    private String modLinkFrom;
    private String modLInkSN;
    private List<String> secApprGroups;
    private List<NCLetterDTO> nNCLetterDTOList;
    private NCTypeDTO ncTypeDTO;

}
