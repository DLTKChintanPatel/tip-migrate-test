// LINT_TAG A227CC653BDF4F6F7EA2ACB43C56F78E505D6AD0CC1BE5E32CB3C150A1E57899
package com.tiptech.tipqadatamodel.domain;


import java.math.BigDecimal;
import java.util.Date;
import java.util.Map;

public class CmEngChngReqRelDTO extends CmEngChngReqRel {
    // non-db fields
    private String caStatus;
    private String chStatus;
    private String cmStatus;
    private String ncStatus;
    private String partDesc;

    // Custom Element Data
    private Map<Long, CmCustomData> customElementDataMap;

    public CmEngChngReqRelDTO() {
    }

    public CmEngChngReqRelDTO(Object[] item) {
        int index = 0;
        this.setCmsn(((BigDecimal) item[index++]).longValue());
        this.setPartNumber((String) item[index++]);
        this.setOldRev((String) item[index++]);
        this.setNewRev((String) item[index++]);
        this.setDmNum((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setDocRev((String) item[index++]);
        this.setDmTypeCode((String) item[index++]);
        this.setDmCategoryCode((String) item[index++]);
        this.setCategory((String) item[index++]);
        this.setChangeClassification((String) item[index++]);
        this.setChangeDisposition((String) item[index++]);
        this.setChangeEffectivity((String) item[index++]);
        this.setCaNum((String) item[index++]);
        this.setChNum((String) item[index++]);
        this.setCmNum((String) item[index++]);
        this.setNcNum((String) item[index++]);
        this.setBusinessUnit((String) item[index++]);
        this.setWhoModified((String) item[index++]);
        this.setDateModified((Date) item[index++]);
        this.setRevision(((BigDecimal) item[index++]).longValue());
        this.setCmEngChngReqRelPk(((BigDecimal) item[index++]).longValue());
        this.setCaStatus((String) item[index++]);
        this.setChStatus((String) item[index++]);
        this.setCmStatus((String) item[index++]);
        this.setNcStatus((String) item[index++]);
        this.setPartDesc((String) item[index++]);
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getChStatus() {
        return chStatus;
    }

    public void setChStatus(String chStatus) {
        this.chStatus = chStatus;
    }

    public String getCmStatus() {
        return cmStatus;
    }

    public void setCmStatus(String cmStatus) {
        this.cmStatus = cmStatus;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public Map<Long, CmCustomData> getCustomElementDataMap() {
        return customElementDataMap;
    }

    public void setCustomElementDataMap(Map<Long, CmCustomData> customElementDataMap) {
        this.customElementDataMap = customElementDataMap;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }
}
