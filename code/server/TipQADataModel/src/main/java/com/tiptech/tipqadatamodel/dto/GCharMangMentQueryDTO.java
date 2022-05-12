// LINT_TAG 557342284E55BE554159ED80983E549419A989000CACE8BA80CBB61E6D68E781
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharMngmntPartNumRel;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;

import java.sql.Clob;

public class GCharMangMentQueryDTO extends GCharManagement {
    String partNumber;
    String partRevision;
    String critRecordList;
    GCharMngmntPartNumRel gCharMngmntPartNumRel;

    public GCharMangMentQueryDTO(Object[] element, boolean hasCriteria) throws Exception {
        int idx = 0;
        setDrawingNo(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setDrawingRev(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setPartNumber(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setPartRevision(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setSupplier(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setSiteCode(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setCustomerNumber(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setManufacturer(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setPoNumber(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setPoLine(TipUtils.convertObjectToLong(element[idx++]));
        setOperationCode(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setStepOrder(TipUtils.convertObjectToLong(element[idx++]));
        setStepOrderSub(TipUtils.convertObjectToLong(element[idx++]));
        setProcessCode(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setCritStatus(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setCritDesc(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setUnits2(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setFirstarticle(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setEngineering(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setLotByLot(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setPeriodicInsp(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setAppliesToCertify(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setSourceInsp(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setIsComplete(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setPlanCode(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setPercentQty(TipUtils.convertObjectToLong(element[idx++]));
        setAql(TipUtils.nullSafeCast(element[idx++]));
        setClassification(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setInspectionLevel(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setPeriodType(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setFrequencyType(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setFrequency(TipUtils.convertObjectToLong(element[idx++]));
        setQuantityType(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setQuantity(TipUtils.nullSafeCast(element[idx++]));
        setDateExpires(TipUtils.nullSafeCast(element[idx++]));
        setFileName(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setDateModified(TipUtils.nullSafeCast(element[idx++]));
        setWhoModified(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setRevision(TipUtils.convertObjectToPrimitiveLong(element[idx++]));
        setrStatus(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setgCharManagementPk(TipUtils.convertObjectToPrimitiveLong(element[idx++]));
        setDecimalTol(TipUtils.nullSafeCast(element[idx++]));
        setDecimalTolX(TipUtils.nullSafeCast(element[idx++]));
        setDecimalTolXX(TipUtils.nullSafeCast(element[idx++]));
        setDecimalTolXXX(TipUtils.nullSafeCast(element[idx++]));
        setAngleTol(TipUtils.nullSafeCast(element[idx++]));
        setAngleTolX(TipUtils.nullSafeCast(element[idx++]));
        setxAxisSegmentStart(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setxAxisSegmentEnd(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setyAxisSegmentStart(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setyAxisSegmentEnd(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setInspectionType(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setUomType(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setSensitivityLevel(StringHelper.getStringValueFromQueryResult(element[idx++]));
        setgCharMngmntPartNumRel(new GCharMngmntPartNumRel(TipUtils.convertObjectToPrimitiveLong(element[idx++]),
                getgCharManagementPk(),
                getPartNumber(),
                getPartRevision(),
                getBusinessUnit(),
                StringHelper.getStringValueFromQueryResult(element[idx++])));
        if (hasCriteria) {
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                setCritRecordList(StringHelper.clobToString((Clob) element[idx]));
            } else {
                setCritRecordList(StringHelper.getStringValueFromQueryResult(element[idx]));
            }
            idx++;
        }
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getCritRecordList() {
        return critRecordList;
    }

    public void setCritRecordList(String critRecordList) {
        this.critRecordList = critRecordList;
    }

    public GCharMngmntPartNumRel getgCharMngmntPartNumRel() {
        return gCharMngmntPartNumRel;
    }

    public void setgCharMngmntPartNumRel(GCharMngmntPartNumRel gCharMngmntPartNumRel) {
        this.gCharMngmntPartNumRel = gCharMngmntPartNumRel;
    }
}
