// LINT_TAG 9FA6A033CA29F0DCF827D24C6E1B2E1BF1D5CA3B79484248C0FDC88C18BBEBF9
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rjw
 */
public class NcAssocWorkOrder {

    private String workOrder;
    private String partNumber;
    private String partRevision;
    private BigDecimal orderQty;
    private String project;
    private String planner;
    private String subjobNum;
    private String customerId;
    private String acctClassCode;
    private String workOrderType;
    private BigDecimal woOffset;
    private Long woPriority;
    private String workSupervisor;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date adddate;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date jobdate;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date schCompleteDate;
    private String businessUnit;
    private BigDecimal addedWoQty;

    public NcAssocWorkOrder () {
    }

    public NcAssocWorkOrder ( Object[] queryResult ) {
        this.workOrder = (String) queryResult[0]; // (queryResult[10] != null) ? ((BigDecimal)queryResult[10]).longValue() : 0;
        this.partNumber = (String) queryResult[1];
        this.partRevision = (String) queryResult[2];
        this.orderQty = ( queryResult[3] != null ) ? new BigDecimal( ( (Number) queryResult[3] ).toString() ) : BigDecimal.ZERO;
        this.project = (String) queryResult[4];
        this.planner = (String) queryResult[5];
        this.subjobNum = (String) queryResult[6];
        this.customerId = (String) queryResult[7];
        this.acctClassCode = (String) queryResult[8];
        this.workOrderType = (String) queryResult[9];
        this.woOffset = ( queryResult[10] != null ) ? ( (BigDecimal) queryResult[10] ) : BigDecimal.ZERO;
        this.woPriority = ( queryResult[11] != null ) ? ( (BigDecimal) queryResult[10] ).longValue() : 0;
        this.workSupervisor = (String) queryResult[12];
        this.adddate = (Date) queryResult[13];
        this.jobdate = (Date) queryResult[14];
        this.schCompleteDate = (Date) queryResult[15];
        this.businessUnit = (String) queryResult[16];
        this.addedWoQty = ( queryResult[17] != null ) ? ( (BigDecimal) queryResult[17] ) : BigDecimal.ZERO;
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getPartRevision () {
        return partRevision;
    }

    public void setPartRevision ( String partRevision ) {
        this.partRevision = partRevision;
    }

    public BigDecimal getOrderQty () {
        return orderQty;
    }

    public void setOrderQty ( BigDecimal orderQty ) {
        this.orderQty = orderQty;
    }

    public String getProject () {
        return project;
    }

    public void setProject ( String project ) {
        this.project = project;
    }

    public String getPlanner () {
        return planner;
    }

    public void setPlanner ( String planner ) {
        this.planner = planner;
    }

    public String getSubjobNum () {
        return subjobNum;
    }

    public void setSubjobNum ( String subjobNum ) {
        this.subjobNum = subjobNum;
    }

    public String getCustomerId () {
        return customerId;
    }

    public void setCustomerId ( String customerId ) {
        this.customerId = customerId;
    }

    public String getAcctClassCode () {
        return acctClassCode;
    }

    public void setAcctClassCode ( String acctClassCode ) {
        this.acctClassCode = acctClassCode;
    }

    public String getWorkOrderType () {
        return workOrderType;
    }

    public void setWorkOrderType ( String workOrderType ) {
        this.workOrderType = workOrderType;
    }

    public BigDecimal getWoOffset () {
        return woOffset;
    }

    public void setWoOffset ( BigDecimal woOffset ) {
        this.woOffset = woOffset;
    }

    public Long getWoPriority () {
        return woPriority;
    }

    public void setWoPriority ( Long woPriority ) {
        this.woPriority = woPriority;
    }

    public String getWorkSupervisor () {
        return workSupervisor;
    }

    public void setWorkSupervisor ( String workSupervisor ) {
        this.workSupervisor = workSupervisor;
    }

    public Date getAdddate () {
        return adddate;
    }

    public void setAdddate ( Date adddate ) {
        this.adddate = adddate;
    }

    public Date getJobdate () {
        return jobdate;
    }

    public void setJobdate ( Date jobdate ) {
        this.jobdate = jobdate;
    }

    public Date getSchCompleteDate () {
        return schCompleteDate;
    }

    public void setSchCompleteDate ( Date schCompleteDate ) {
        this.schCompleteDate = schCompleteDate;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public BigDecimal getAddedWoQty () {
        return addedWoQty;
    }

    public void setAddedWoQty ( BigDecimal addedWoQty ) {
        this.addedWoQty = addedWoQty;
    }
}
