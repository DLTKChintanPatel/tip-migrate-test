// LINT_TAG B1284912956544D636E7F45CDA4967BF4F42C069223E1CCEE26B93E8AEEDB61D
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_SERIAL_ASSIGN")
public class StgSerialAssign extends StgMasterBase {
     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "SN_TRANS_TMP_ID")
     private long stgSerialAssignPk;
     @Column(name = "SERIALNUM", length = 40)
     private String serialnum;
     @Column(name = "PART_NUMBER", nullable = false, length = 50)
     private String partNumber;
     @Column(name = "WORK_ORDER", length = 50)
     private String workOrder;
     @Column(name = "OPERATION", nullable = false, length = 15)
     private String operation;
     @Column(name = "OPDATETIME", length = 7)
     private Date opdatetime;
     @Column(name = "OPERATOR", length = 8)
     private String operator;
     @Column(name = "DEFECTNUM", length = 8)
     private String defectnum;
     @Column(name = "COMPONENT", length = 50)
     private String component;
     @Column(name = "DESIGNATE", length = 255)
     private String designate;
     @Column(name = "COMPVEND", length = 30)
     private String compvend;
     @Column(name = "TRANS_TMP_MTSN")
     private Long transTmpMtsn;
     @Column(name = "OPERRESP", length = 8)
     private String operresp;
     @Column(name = "QUE_TIME_HRS")
     private BigDecimal queTimeHrs;
     @Column(name = "RETEST_INSP", length = 1)
     private String retestInsp;
     @Column(name = "DEFECT_QTY")
     private Long defectQty;
     @Column(name = "NCSN")
     private Long ncsn;
     @Column(name = "CHAMBER")
     private Byte chamber;
     @Column(name = "TEST_SET", length = 2)
     private String testSet;
     @Column(name = "SYSTEM")
     private Byte system;
     @Column(name = "STATION", length = 2)
     private String station;
     @Column(name = "CHANNEL")
     private Byte channel;
     @Column(name = "CYCLE", length = 3)
     private String cycle;
     @Column(name = "TEMP", length = 2)
     private String temp;
     @Column(name = "VOLTAGE", length = 1)
     private String voltage;
     @Column(name = "VIB", length = 1)
     private String vib;
     @Column(name = "NOTES_MTSN")
     private Long notesMtsn;
     @Column(name = "FAILURE_SN")
     private Long failureSn;
     @Column(name = "FAILURE_GROUPING")
     private Long failureGrouping;
     @Column(name = "FAILURE_PARENT")
     private Long failureParent;
     @Column(name = "ESS_SESSION_SN")
     private Long essSessionSn;
     @Column(name = "ESS_TESTDATE", length = 7)
     private Date essTestdate;
     @Column(name = "ESS_SET_NUMBER")
     private Long essSetNumber;
     @Column(name = "ESS_SET_POSITION")
     private Long essSetPosition;
     @Column(name = "ATTACHMENT_GRP", nullable = false)
     private long attachmentGrp;
     @Column(name = "DEFECT_POPUP_SN")
     private Long defectPopupSn;
     @Column(name = "TEST_CYCLE", length = 5)
     private String testCycle;
     @Column(name = "TEST_TIME", length = 10)
     private String testTime;
     @Column(name = "ETI", length = 5)
     private String eti;
     @Column(name = "FAIL_DEP_ON_ENV", length = 1)
     private String failDepOnEnv;
     @Column(name = "AMBIENT", length = 1)
     private String ambient;
     @Column(name = "BURNIN_TEMP", length = 1)
     private String burninTemp;
     @Column(name = "BURNIN_TEMP_DESC", length = 5)
     private String burninTempDesc;
     @Column(name = "VIBR_LVL", length = 1)
     private String vibrLvl;
     @Column(name = "VIBR_LVL_DESC", length = 5)
     private String vibrLvlDesc;
     @Column(name = "OTHER_ENV", length = 20)
     private String otherEnv;
     @Column(name = "BIT", length = 1)
     private String bit;
     @Column(name = "FUNCTIONAL", length = 1)
     private String functional;
     @Column(name = "ATP", length = 1)
     private String atp;
     @Column(name = "ATE", length = 1)
     private String ate;
     @Column(name = "VISUAL", length = 1)
     private String visual;
     @Column(name = "PHOTOMETRICS", length = 1)
     private String photometrics;
     @Column(name = "OTHER_DETECT", length = 1)
     private String otherDetect;
     @Column(name = "OTHER_DETECT_DESC", length = 10)
     private String otherDetectDesc;
     @Column(name = "PART_REV", length = 20)
     private String partRev;
     @Column(name = "PREV_WORK_ORDER", length = 50)
     private String prevWorkOrder;
     @Column(name = "NCNUMBER", length = 10)
     private String ncnumber;
     @Column(name = "NC_LETTER", length = 2)
     private String ncLetter;
     @Column(name = "LINE_QTY")
     private Long lineQty;
     @Column(name = "WORK_CENTER", length = 30)
     private String workCenter;
     @Column(name = "DATE_CODE", length = 20)
     private String dateCode;
     @Column(name = "ACCEPTED", length = 1)
     private String accepted;
     @Column(name = "DATE_CODE_QUANTITY")
     private Long dateCodeQuantity;
     @Column(name = "LOT_CODE", length = 50)
     private String lotCode;
     @Column(name = "SN_POPUP_TYPE", length = 30)
     private String snPopupType;
     @Column(name = "FIELD1")
     private BigDecimal field1;
     @Column(name = "FIELD2")
     private BigDecimal field2;
     @Column(name = "FIELD3")
     private BigDecimal field3;
     @Column(name = "FIELD4")
     private BigDecimal field4;
     @Column(name = "FIELD5")
     private BigDecimal field5;
     @Column(name = "FIELD6")
     private BigDecimal field6;
     @Column(name = "FIELD7")
     private BigDecimal field7;
     @Column(name = "FIELD8")
     private BigDecimal field8;
     @Column(name = "FIELD9")
     private BigDecimal field9;
     @Column(name = "FIELD10")
     private BigDecimal field10;
     @Column(name = "FIELD11", length = 40)
     private String field11;
     @Column(name = "FIELD12", length = 40)
     private String field12;
     @Column(name = "FIELD13", length = 40)
     private String field13;
     @Column(name = "FIELD14", length = 40)
     private String field14;
     @Column(name = "FIELD15", length = 40)
     private String field15;
     @Column(name = "FIELD16", length = 40)
     private String field16;
     @Column(name = "FIELD17", length = 40)
     private String field17;
     @Column(name = "FIELD18", length = 40)
     private String field18;
     @Column(name = "FIELD19", length = 40)
     private String field19;
     @Column(name = "FIELD20", length = 40)
     private String field20;
     @Column(name = "CUSTOM_POP_REVISION")
     private Long customPopRevision;
     @Column(name = "STORED_UID", length = 90)
     private String storedUid;
     @Column(name = "RAW_UID", length = 90)
     private String rawUid;
     @Column(name = "CONCATENATED_UID", length = 90)
     private String concatenatedUid;
     @Column(name = "LABEL_PRINTED", length = 1)
     private String labelPrinted;
     @Column(name = "STEP_ORDER")
     private Long stepOrder;
     @Column(name = "HEAT_CODE", length = 20)
     private String heatCode;
     @Column(name = "TRANSACTION_TYPE", length = 10)
     private String transactionType;
     @Column(name = "SITE_CODE", length = 15)
     private String siteCode;
     @Column(name = "USAGE_SN")
     private Long usageSn;
     @Column(name = "CUST_SERIAL_NUMBER", length = 40)
     private String custSerialNumber;
     @Column(name = "CONTRACT", length = 130)
     private String contract;
     @Column(name = "CONTRACT_LINE")
     private Long contractLine;
     @Column(name = "ASSET_ID", length = 10)
     private String assetId;
     @Column(name = "CUSTOMER_NUMBER", length = 30)
     private String customerNumber;
     @Column(name = "LOCATE_CODE", length = 60)
     private String locateCode;
     @Column(name = "FROM_HOST", nullable = false, length = 1)
     private String fromHost;
     @Column(name = "TRACE_CODE", length = 60)
     private String traceCode;
     @Column(name = "PART_MOD_SN")
     private Long partModSn;
     @Column(name = "COMPONENT_SN", length = 40)
     private String componentSn;
     @Column(name = "NEXT_OPERATION_STEP_ORDER")
     private Long nextOperationStepOrder;
     @Column(name = "FACTORY_CODE", length = 10)
     private String factoryCode;
     @Column(name = "STEP_ORDER_SUB")
     private Long stepOrderSub;
     @Column(name = "PROJECT", length = 50)
     private String project;
     @Column(name = "CREATE_CONFIGURATION", length = 1)
     private String createConfiguration;
     @Column(name = "OPCODE_REVISION")
     private Long opcodeRevision;

    public long getStgSerialAssignPk() {
        return this.stgSerialAssignPk;
    }
    
    public void setStgSerialAssignPk(long stgSerialAssignPk) {
        this.stgSerialAssignPk = stgSerialAssignPk;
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

