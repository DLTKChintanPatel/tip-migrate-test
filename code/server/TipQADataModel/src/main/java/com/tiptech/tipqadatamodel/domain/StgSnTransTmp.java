// LINT_TAG CBEC9A3C786B1ADE9D579B0C35353AB86B6BF3F8A4EF248E2F77EF02695DE953
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

public class StgSnTransTmp extends StgMasterBase {


     private long stgSnTransTmpPk;
     private String serialnum;
     private String partNumber;
     private String workOrder;
     private String operation;
     private Date opdatetime;
     private String operator;
     private String defectnum;
     private String component;
     private String designate;
     private String compvend;
     private Long transTmpMtsn;
     private String operresp;
     private BigDecimal queTimeHrs;
     private String retestInsp;
     private Long defectQty;
     private Long ncsn;
     private Byte chamber;
     private String testSet;
     private Byte system;
     private String station;
     private Byte channel;
     private String cycle;
     private String temp;
     private String voltage;
     private String vib;
     private Long notesMtsn;
     private Long failureSn;
     private Long failureGrouping;
     private Long failureParent;
     private Long essSessionSn;
     private Date essTestdate;
     private Long essSetNumber;
     private Long essSetPosition;
     private long attachmentGrp;
     private Long defectPopupSn;
     private String testCycle;
     private String testTime;
     private String eti;
     private String failDepOnEnv;
     private String ambient;
     private String burninTemp;
     private String burninTempDesc;
     private String vibrLvl;
     private String vibrLvlDesc;
     private String otherEnv;
     private String bit;
     private String functional;
     private String atp;
     private String ate;
     private String visual;
     private String photometrics;
     private String otherDetect;
     private String otherDetectDesc;
     private String businessUnit;
     private String partRev;
     private String prevWorkOrder;
     private String ncnumber;
     private String ncLetter;
     private Long lineQty;
     private String workCenter;
     private String dateCode;
     private String accepted;
     private Long dateCodeQuantity;
     private String lotCode;
     private String snPopupType;
     private BigDecimal field1;
     private BigDecimal field2;
     private BigDecimal field3;
     private BigDecimal field4;
     private BigDecimal field5;
     private BigDecimal field6;
     private BigDecimal field7;
     private BigDecimal field8;
     private BigDecimal field9;
     private BigDecimal field10;
     private String field11;
     private String field12;
     private String field13;
     private String field14;
     private String field15;
     private String field16;
     private String field17;
     private String field18;
     private String field19;
     private String field20;
     private Long customPopRevision;
     private String storedUid;
     private String rawUid;
     private String concatenatedUid;
     private String labelPrinted;
     private Long stepOrder;
     private String heatCode;
     private String transactionType;
     private String siteCode;
     private Long usageSn;
     private String custSerialNumber;
     private String contract;
     private Long contractLine;
     private String assetId;
     private String customerNumber;
     private String locateCode;
     private String fromHost;
     private String hostMrpType;
     private String hostOrganization;
     private Date hostLastImportDate;
     private String traceCode;
     private Long partModSn;
     private String componentSn;
     private String rStatus;
     private Long nextOperationStepOrder;
     private String factoryCode;
     private Long stepOrderSub;
     private String project;
     private String createConfiguration;
     private Long opcodeRevision;

    public long getStgSnTransTmpPk() {
        return this.stgSnTransTmpPk;
    }
    
    public void setStgSnTransTmpPk(long stgSnTransTmpPk) {
        this.stgSnTransTmpPk = stgSnTransTmpPk;
    }
    public String getSerialnum() {
        return this.serialnum;
    }
    
    public void setSerialnum(String serialnum) {
        this.serialnum = serialnum;
    }
    public String getPartNumber() {
        return this.partNumber;
    }
    
    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
    public String getWorkOrder() {
        return this.workOrder;
    }
    
    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
    public String getOperation() {
        return this.operation;
    }
    
    public void setOperation(String operation) {
        this.operation = operation;
    }
    public Date getOpdatetime() {
        return this.opdatetime;
    }
    
    public void setOpdatetime(Date opdatetime) {
        this.opdatetime = opdatetime;
    }
    public String getOperator() {
        return this.operator;
    }
    
    public void setOperator(String operator) {
        this.operator = operator;
    }
    public String getDefectnum() {
        return this.defectnum;
    }
    
    public void setDefectnum(String defectnum) {
        this.defectnum = defectnum;
    }
    public String getComponent() {
        return this.component;
    }
    
    public void setComponent(String component) {
        this.component = component;
    }
    public String getDesignate() {
        return this.designate;
    }
    
    public void setDesignate(String designate) {
        this.designate = designate;
    }
    public String getCompvend() {
        return this.compvend;
    }
    
    public void setCompvend(String compvend) {
        this.compvend = compvend;
    }
    public Long getTransTmpMtsn() {
        return this.transTmpMtsn;
    }
    
    public void setTransTmpMtsn(Long transTmpMtsn) {
        this.transTmpMtsn = transTmpMtsn;
    }
    public String getOperresp() {
        return this.operresp;
    }
    
    public void setOperresp(String operresp) {
        this.operresp = operresp;
    }
    public BigDecimal getQueTimeHrs() {
        return this.queTimeHrs;
    }
    
    public void setQueTimeHrs(BigDecimal queTimeHrs) {
        this.queTimeHrs = queTimeHrs;
    }
    public String getRetestInsp() {
        return this.retestInsp;
    }
    
    public void setRetestInsp(String retestInsp) {
        this.retestInsp = retestInsp;
    }
    public Long getDefectQty() {
        return this.defectQty;
    }
    
    public void setDefectQty(Long defectQty) {
        this.defectQty = defectQty;
    }
    public Long getNcsn() {
        return this.ncsn;
    }
    
    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }
    public Byte getChamber() {
        return this.chamber;
    }
    
    public void setChamber(Byte chamber) {
        this.chamber = chamber;
    }
    public String getTestSet() {
        return this.testSet;
    }
    
    public void setTestSet(String testSet) {
        this.testSet = testSet;
    }
    public Byte getSystem() {
        return this.system;
    }
    
    public void setSystem(Byte system) {
        this.system = system;
    }
    public String getStation() {
        return this.station;
    }
    
    public void setStation(String station) {
        this.station = station;
    }
    public Byte getChannel() {
        return this.channel;
    }
    
    public void setChannel(Byte channel) {
        this.channel = channel;
    }
    public String getCycle() {
        return this.cycle;
    }
    
    public void setCycle(String cycle) {
        this.cycle = cycle;
    }
    public String getTemp() {
        return this.temp;
    }
    
    public void setTemp(String temp) {
        this.temp = temp;
    }
    public String getVoltage() {
        return this.voltage;
    }
    
    public void setVoltage(String voltage) {
        this.voltage = voltage;
    }
    public String getVib() {
        return this.vib;
    }
    
    public void setVib(String vib) {
        this.vib = vib;
    }
    public Long getNotesMtsn() {
        return this.notesMtsn;
    }
    
    public void setNotesMtsn(Long notesMtsn) {
        this.notesMtsn = notesMtsn;
    }
    public Long getFailureSn() {
        return this.failureSn;
    }
    
    public void setFailureSn(Long failureSn) {
        this.failureSn = failureSn;
    }
    public Long getFailureGrouping() {
        return this.failureGrouping;
    }
    
    public void setFailureGrouping(Long failureGrouping) {
        this.failureGrouping = failureGrouping;
    }
    public Long getFailureParent() {
        return this.failureParent;
    }
    
    public void setFailureParent(Long failureParent) {
        this.failureParent = failureParent;
    }
    public Long getEssSessionSn() {
        return this.essSessionSn;
    }
    
    public void setEssSessionSn(Long essSessionSn) {
        this.essSessionSn = essSessionSn;
    }
    public Date getEssTestdate() {
        return this.essTestdate;
    }
    
    public void setEssTestdate(Date essTestdate) {
        this.essTestdate = essTestdate;
    }
    public Long getEssSetNumber() {
        return this.essSetNumber;
    }
    
    public void setEssSetNumber(Long essSetNumber) {
        this.essSetNumber = essSetNumber;
    }
    public Long getEssSetPosition() {
        return this.essSetPosition;
    }
    
    public void setEssSetPosition(Long essSetPosition) {
        this.essSetPosition = essSetPosition;
    }
    public long getAttachmentGrp() {
        return this.attachmentGrp;
    }
    
    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }
    public Long getDefectPopupSn() {
        return this.defectPopupSn;
    }
    
    public void setDefectPopupSn(Long defectPopupSn) {
        this.defectPopupSn = defectPopupSn;
    }
    public String getTestCycle() {
        return this.testCycle;
    }
    
    public void setTestCycle(String testCycle) {
        this.testCycle = testCycle;
    }
    public String getTestTime() {
        return this.testTime;
    }
    
    public void setTestTime(String testTime) {
        this.testTime = testTime;
    }
    public String getEti() {
        return this.eti;
    }
    
    public void setEti(String eti) {
        this.eti = eti;
    }
    public String getFailDepOnEnv() {
        return this.failDepOnEnv;
    }
    
    public void setFailDepOnEnv(String failDepOnEnv) {
        this.failDepOnEnv = failDepOnEnv;
    }
    public String getAmbient() {
        return this.ambient;
    }
    
    public void setAmbient(String ambient) {
        this.ambient = ambient;
    }
    public String getBurninTemp() {
        return this.burninTemp;
    }
    
    public void setBurninTemp(String burninTemp) {
        this.burninTemp = burninTemp;
    }
    public String getBurninTempDesc() {
        return this.burninTempDesc;
    }
    
    public void setBurninTempDesc(String burninTempDesc) {
        this.burninTempDesc = burninTempDesc;
    }
    public String getVibrLvl() {
        return this.vibrLvl;
    }
    
    public void setVibrLvl(String vibrLvl) {
        this.vibrLvl = vibrLvl;
    }
    public String getVibrLvlDesc() {
        return this.vibrLvlDesc;
    }
    
    public void setVibrLvlDesc(String vibrLvlDesc) {
        this.vibrLvlDesc = vibrLvlDesc;
    }
    public String getOtherEnv() {
        return this.otherEnv;
    }
    
    public void setOtherEnv(String otherEnv) {
        this.otherEnv = otherEnv;
    }
    public String getBit() {
        return this.bit;
    }
    
    public void setBit(String bit) {
        this.bit = bit;
    }
    public String getFunctional() {
        return this.functional;
    }
    
    public void setFunctional(String functional) {
        this.functional = functional;
    }
    public String getAtp() {
        return this.atp;
    }
    
    public void setAtp(String atp) {
        this.atp = atp;
    }
    public String getAte() {
        return this.ate;
    }
    
    public void setAte(String ate) {
        this.ate = ate;
    }
    public String getVisual() {
        return this.visual;
    }
    
    public void setVisual(String visual) {
        this.visual = visual;
    }
    public String getPhotometrics() {
        return this.photometrics;
    }
    
    public void setPhotometrics(String photometrics) {
        this.photometrics = photometrics;
    }
    public String getOtherDetect() {
        return this.otherDetect;
    }
    
    public void setOtherDetect(String otherDetect) {
        this.otherDetect = otherDetect;
    }
    public String getOtherDetectDesc() {
        return this.otherDetectDesc;
    }
    
    public void setOtherDetectDesc(String otherDetectDesc) {
        this.otherDetectDesc = otherDetectDesc;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getPartRev() {
        return this.partRev;
    }
    
    public void setPartRev(String partRev) {
        this.partRev = partRev;
    }
    public String getPrevWorkOrder() {
        return this.prevWorkOrder;
    }
    
    public void setPrevWorkOrder(String prevWorkOrder) {
        this.prevWorkOrder = prevWorkOrder;
    }
    public String getNcnumber() {
        return this.ncnumber;
    }
    
    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }
    public String getNcLetter() {
        return this.ncLetter;
    }
    
    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }
    public Long getLineQty() {
        return this.lineQty;
    }
    
    public void setLineQty(Long lineQty) {
        this.lineQty = lineQty;
    }
    public String getWorkCenter() {
        return this.workCenter;
    }
    
    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }
    public String getDateCode() {
        return this.dateCode;
    }
    
    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }
    public String getAccepted() {
        return this.accepted;
    }
    
    public void setAccepted(String accepted) {
        this.accepted = accepted;
    }
    public Long getDateCodeQuantity() {
        return this.dateCodeQuantity;
    }
    
    public void setDateCodeQuantity(Long dateCodeQuantity) {
        this.dateCodeQuantity = dateCodeQuantity;
    }
    public String getLotCode() {
        return this.lotCode;
    }
    
    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }
    public String getSnPopupType() {
        return this.snPopupType;
    }
    
    public void setSnPopupType(String snPopupType) {
        this.snPopupType = snPopupType;
    }
    public BigDecimal getField1() {
        return this.field1;
    }
    
    public void setField1(BigDecimal field1) {
        this.field1 = field1;
    }
    public BigDecimal getField2() {
        return this.field2;
    }
    
    public void setField2(BigDecimal field2) {
        this.field2 = field2;
    }
    public BigDecimal getField3() {
        return this.field3;
    }
    
    public void setField3(BigDecimal field3) {
        this.field3 = field3;
    }
    public BigDecimal getField4() {
        return this.field4;
    }
    
    public void setField4(BigDecimal field4) {
        this.field4 = field4;
    }
    public BigDecimal getField5() {
        return this.field5;
    }
    
    public void setField5(BigDecimal field5) {
        this.field5 = field5;
    }
    public BigDecimal getField6() {
        return this.field6;
    }
    
    public void setField6(BigDecimal field6) {
        this.field6 = field6;
    }
    public BigDecimal getField7() {
        return this.field7;
    }
    
    public void setField7(BigDecimal field7) {
        this.field7 = field7;
    }
    public BigDecimal getField8() {
        return this.field8;
    }
    
    public void setField8(BigDecimal field8) {
        this.field8 = field8;
    }
    public BigDecimal getField9() {
        return this.field9;
    }
    
    public void setField9(BigDecimal field9) {
        this.field9 = field9;
    }
    public BigDecimal getField10() {
        return this.field10;
    }
    
    public void setField10(BigDecimal field10) {
        this.field10 = field10;
    }
    public String getField11() {
        return this.field11;
    }
    
    public void setField11(String field11) {
        this.field11 = field11;
    }
    public String getField12() {
        return this.field12;
    }
    
    public void setField12(String field12) {
        this.field12 = field12;
    }
    public String getField13() {
        return this.field13;
    }
    
    public void setField13(String field13) {
        this.field13 = field13;
    }
    public String getField14() {
        return this.field14;
    }
    
    public void setField14(String field14) {
        this.field14 = field14;
    }
    public String getField15() {
        return this.field15;
    }
    
    public void setField15(String field15) {
        this.field15 = field15;
    }
    public String getField16() {
        return this.field16;
    }
    
    public void setField16(String field16) {
        this.field16 = field16;
    }
    public String getField17() {
        return this.field17;
    }
    
    public void setField17(String field17) {
        this.field17 = field17;
    }
    public String getField18() {
        return this.field18;
    }
    
    public void setField18(String field18) {
        this.field18 = field18;
    }
    public String getField19() {
        return this.field19;
    }
    
    public void setField19(String field19) {
        this.field19 = field19;
    }
    public String getField20() {
        return this.field20;
    }
    
    public void setField20(String field20) {
        this.field20 = field20;
    }
    public Long getCustomPopRevision() {
        return this.customPopRevision;
    }
    
    public void setCustomPopRevision(Long customPopRevision) {
        this.customPopRevision = customPopRevision;
    }
    public String getStoredUid() {
        return this.storedUid;
    }
    
    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }
    public String getRawUid() {
        return this.rawUid;
    }
    
    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }
    public String getConcatenatedUid() {
        return this.concatenatedUid;
    }
    
    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }
    public String getLabelPrinted() {
        return this.labelPrinted;
    }
    
    public void setLabelPrinted(String labelPrinted) {
        this.labelPrinted = labelPrinted;
    }
    public Long getStepOrder() {
        return this.stepOrder;
    }
    
    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }
    public String getHeatCode() {
        return this.heatCode;
    }
    
    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }
    public String getTransactionType() {
        return this.transactionType;
    }
    
    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }
    public String getSiteCode() {
        return this.siteCode;
    }
    
    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
    public Long getUsageSn() {
        return this.usageSn;
    }
    
    public void setUsageSn(Long usageSn) {
        this.usageSn = usageSn;
    }
    public String getCustSerialNumber() {
        return this.custSerialNumber;
    }
    
    public void setCustSerialNumber(String custSerialNumber) {
        this.custSerialNumber = custSerialNumber;
    }
    public String getContract() {
        return this.contract;
    }
    
    public void setContract(String contract) {
        this.contract = contract;
    }
    public Long getContractLine() {
        return this.contractLine;
    }
    
    public void setContractLine(Long contractLine) {
        this.contractLine = contractLine;
    }
    public String getAssetId() {
        return this.assetId;
    }
    
    public void setAssetId(String assetId) {
        this.assetId = assetId;
    }
    public String getCustomerNumber() {
        return this.customerNumber;
    }
    
    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }
    public String getLocateCode() {
        return this.locateCode;
    }
    
    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }
    public String getFromHost() {
        return this.fromHost;
    }
    
    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }
    public String getHostMrpType() {
        return this.hostMrpType;
    }
    
    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }
    public String getHostOrganization() {
        return this.hostOrganization;
    }
    
    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }
    public Date getHostLastImportDate() {
        return this.hostLastImportDate;
    }
    
    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }
    public String getTraceCode() {
        return this.traceCode;
    }
    
    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }
    public Long getPartModSn() {
        return this.partModSn;
    }
    
    public void setPartModSn(Long partModSn) {
        this.partModSn = partModSn;
    }
    public String getComponentSn() {
        return this.componentSn;
    }
    
    public void setComponentSn(String componentSn) {
        this.componentSn = componentSn;
    }
    public String getrStatus() {
        return this.rStatus;
    }
    
    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }
    public Long getNextOperationStepOrder() {
        return this.nextOperationStepOrder;
    }
    
    public void setNextOperationStepOrder(Long nextOperationStepOrder) {
        this.nextOperationStepOrder = nextOperationStepOrder;
    }
    public String getFactoryCode() {
        return this.factoryCode;
    }
    
    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }
    public Long getStepOrderSub() {
        return this.stepOrderSub;
    }
    
    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }
    public String getProject() {
        return this.project;
    }
    
    public void setProject(String project) {
        this.project = project;
    }
    public String getCreateConfiguration() {
        return this.createConfiguration;
    }
    
    public void setCreateConfiguration(String createConfiguration) {
        this.createConfiguration = createConfiguration;
    }
    public Long getOpcodeRevision() {
        return this.opcodeRevision;
    }
    
    public void setOpcodeRevision(Long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }

    public String getLoggableString() {
        StringBuilder strBuilder = new StringBuilder(200);

        strBuilder.append("[ ");
        if (partNumber != null) {
            strBuilder.append("Part Number: ");
            strBuilder.append(partNumber);
        }
        if (serialnum != null) {
            strBuilder.append(", ");
            strBuilder.append("Serial Number: ");
            strBuilder.append(serialnum);
        }
        if (workOrder != null) {
            strBuilder.append(", ");
            strBuilder.append("Work Order: ");
            strBuilder.append(workOrder);
        }
        if (dateCode != null) {
            strBuilder.append(", ");
            strBuilder.append("Date Code: ");
            strBuilder.append(dateCode);
        }
        if (lotCode != null) {
            strBuilder.append(", ");
            strBuilder.append("Lot Code: ");
            strBuilder.append(lotCode);
        }
        if (heatCode != null) {
            strBuilder.append(", ");
            strBuilder.append("Heat Code: ");
            strBuilder.append(heatCode);
        }
        strBuilder.append(" ]");
        return strBuilder.toString();
    }
}


