// LINT_TAG C1223FA370C602D700BA0A446DFC2F082F0FEAA858E8720A09822C6BD7BF102D
package com.tiptech.tipqadatamodel.dto;

public class TcmFilteredWorkOrderBomDTO {
    String workOrder;
    Long stepOrder;
    String traceByLotCode;
    String traceBySN;
    String traceByShelfLife;
    String project;
    String task;
    String partNumber;
    String partDesc;
    Long requiredQty;
    String designRev;
    String findNumber;
    String planningGroup;
    Long llsn;
    Long taskId;
    Long projectId;
    String wareHouse;
    Long snBomLowerPk;
    Long availableQuantity;
    
    public TcmFilteredWorkOrderBomDTO() {}
    
    public TcmFilteredWorkOrderBomDTO(Object[] item) {
        int i = 0;
        this.traceByLotCode = (String) item[i++];
        this.traceBySN = (String) item[i++];
        this.traceByShelfLife = (String) item[i++];
        this.stepOrder = item[i] == null ? 0 : ((Number) item[i]).longValue();
        ++i;
        this.workOrder = (String) item[i++];
        this.partNumber = (String) item[i++];
        this.partDesc = (String) item[i++];
        this.project = (String) item[i++];
        this.task = (String) item[i++];
        this.requiredQty = item[i] == null ? 0 : ((Number) item[i]).longValue();
        ++i;
        this.designRev = (String) item[i++];
        this.findNumber = (String) item[i++];
        this.planningGroup = (String) item[i++];
        this.llsn = ((Number) item[i++]).longValue();
        this.taskId = item[i] == null ? 0 : ((Number) item[i]).longValue();
        ++i;
        this.projectId = item[i] == null ? 0 : ((Number) item[i]).longValue();
        ++i;
        this.wareHouse = (String) item[i++];
        this.snBomLowerPk = ((Number) item[i++]).longValue();
        this.availableQuantity = item[i] == null ? 0 : ((Number) item[i]).longValue();
        ++i;
        this.availableQuantity += item[i] == null ? 0 : ((Number) item[i]).longValue();
    }

    public String getWareHouse() {
        return wareHouse;
    }

    public void setWareHouse(String wareHouse) {
        this.wareHouse = wareHouse;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getLlsn() {
        return llsn;
    }

    public void setLlsn(Long llsn) {
        this.llsn = llsn;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getTraceByLotCode() {
        return traceByLotCode;
    }

    public void setTraceByLotCode(String traceByLotCode) {
        this.traceByLotCode = traceByLotCode;
    }

    public String getTraceBySN() {
        return traceBySN;
    }

    public void setTraceBySN(String traceBySN) {
        this.traceBySN = traceBySN;
    }

    public String getTraceByShelfLife() {
        return traceByShelfLife;
    }

    public void setTraceByShelfLife(String traceByShelfLife) {
        this.traceByShelfLife = traceByShelfLife;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getTask() {
        return task;
    }

    public void setTask(String task) {
        this.task = task;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public Long getRequiredQty() {
        return requiredQty;
    }

    public void setRequiredQty(Long requiredQty) {
        this.requiredQty = requiredQty;
    }

    public String getDesignRev() {
        return designRev;
    }

    public void setDesignRev(String designRev) {
        this.designRev = designRev;
    }

    public String getFindNumber() {
        return findNumber;
    }

    public void setFindNumber(String findNumber) {
        this.findNumber = findNumber;
    }

    public Long getSnBomLowerPk() {
        return snBomLowerPk;
    }

    public void setSnBomLowerPk(Long snBomLowerPk) {
        this.snBomLowerPk = snBomLowerPk;
    }

    public Long getAvailableQuantity() {
        return availableQuantity;
    }

    public void setAvailableQuantity(Long availableQuantity) {
        this.availableQuantity = availableQuantity;
    }
}