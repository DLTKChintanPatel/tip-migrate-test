// LINT_TAG 2EFB32BAD6FC41419D2A501FD4DF7B771D621E1BC9B100DAF79F227C3DC73722
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class WorkListResults extends BaseDTO {

    private String workOrder;
    private String partNumber;
    private String workOrderStatus;
    private String partHeld;
    private String openNc;
    private String partRevision;
    private String project;
    private BigDecimal orderQty;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date dateCompletionScheduled;
    private List<WorkListRouting> workListRouting;

    public void updateObject ( Object[] queryResponse ) {

        if ( queryResponse == null || queryResponse.length < 1 ) {
            StringBuffer message = new StringBuffer( 500 )
                    .append( "Expecting a non-null query response array with a length of 14." )
                    .append( "\nReceived the value :" )
                    .append( "\n" )
                    .append( Arrays.toString( queryResponse ) );

            throw new IllegalArgumentException( message.toString() );
        }

        this.workOrder = (String) queryResponse[0];
        this.partNumber = (String) queryResponse[1];
        this.workOrderStatus = (String) queryResponse[2];
        this.partRevision = (String) queryResponse[3];
        this.project = (String) queryResponse[4];
        this.orderQty = queryResponse[5] != null ? new BigDecimal( ( (Number) queryResponse[5] ).toString() ) : null;
        this.dateCompletionScheduled = (Date) queryResponse[6];
        this.partHeld = (String) queryResponse[8];
        this.openNc = String.valueOf( queryResponse[9] );

    }

    public List<WorkListRouting> getWorkListRouting () {
        return workListRouting;
    }

    public void setWorkListRouting ( List<WorkListRouting> workListRouting ) {
        this.workListRouting = workListRouting;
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

    public String getWorkOrderStatus () {
        return workOrderStatus;
    }

    public void setWorkOrderStatus ( String workOrderStatus ) {
        this.workOrderStatus = workOrderStatus;
    }

    public String getPartHeld () {
        return partHeld;
    }

    public void setPartHeld ( String partHeld ) {
        this.partHeld = partHeld;
    }

    public String getOpenNc () {
        return openNc;
    }

    public void setOpenNc ( String openNc ) {
        this.openNc = openNc;
    }

    public String getPartRevision () {
        return partRevision;
    }

    public void setPartRevision ( String partRevision ) {
        this.partRevision = partRevision;
    }

    public String getProject () {
        return project;
    }

    public void setProject ( String project ) {
        this.project = project;
    }

    public BigDecimal getOrderQty () {
        return orderQty;
    }

    public void setOrderQty ( BigDecimal orderQty ) {
        this.orderQty = orderQty;
    }

    public Date getDateCompletionScheduled () {
        return dateCompletionScheduled;
    }

    public void setDateCompletionScheduled ( Date dateCompletionScheduled ) {
        this.dateCompletionScheduled = dateCompletionScheduled;
    }

}
