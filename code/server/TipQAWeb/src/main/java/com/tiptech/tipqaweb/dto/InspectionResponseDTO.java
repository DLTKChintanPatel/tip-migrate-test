package com.tiptech.tipqaweb.dto;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpType;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class InspectionResponseDTO {

    // populate this from the InspectionListingRequestDTO

    private String orderNum;
    private String operation;
    private Integer stepOrder;
    private Integer subStepOrder;
    private String[] serials;
    private String ipType;
    private Integer lotQty;
    private String location;
    private String factory;
    private String workCenter;
    private String drawingRev;
    private Integer releaseNum;
    private String warehouse;
    private String programCode;
    private String[] processCodes;

    /*
     SEE:
     Load New Criteria.   & loadSpecCrit
     IpInspectionCriteria 
     IpInspectionCriteria domain.  Fields, specMin, specMax, target, measure map to data 
     type Number(13,6) in the database.  6 decimal places without rounding errors 
     are required for these fields. 
     */
    private long critSN;
    private String critCode;
    private String critType;
    private long critRev;
    private String critDesc;
    private String blankCritDesc;
    private String businessUnit;
    private String originatingBusinessUnit;
    private long revision;
    private String loginID;
    private String skillLevel;
    private long sampleSize;
    private boolean measurementRequired;
    private String toleranceType;
    private String measurementType;
    private String preloadQtyType;
    private long numberRowsPerPiece;
    private BigDecimal specMin;
    private BigDecimal specMax;
    private BigDecimal target;
    private BigDecimal measure;
    private String attribute;
    private long numResultSN;
    private String serialNumber;
    private String piece;
    private long passQty;
    private long failQty;
    private String operationStatus;
    private String defectCode;
    private String result;
    private long resultMTSN;
    private String instructions;
    private long instructionsMTSN;
    private long blankInstructionsMTSN;
    private String blankInstructions;
    private Date revisionDate;
    private long critGroupOrder;
    private long critCodeOrder;
    private long attachmentGrp;
    private String periodType;
    private String internalCritType;
    private long resultAttachmentGrp;
    private long attachmentGrpViewable;
    private String whoModified;
    private Date dateModified;
    private long rowOrder;

    /*This comes from the initial json request*/
    
    private String serialNum;
    private String mrpStatus;
    private Date dateTransact;
    private long ipTransactSn;

    
    // SEE IP Type.Each inspection is related 
    private IpType ipTypeObj;

    private List<IpSetup> ipSetupList;
    private List<GOperationStatus> gOperationStatusList;

    // SEE Defect Code lookup.A list of Defect Codes used to populate the Defect Code cell drop down
    
    private List<GSkillsToEmp> gSkillsToEmpList;
}
