// LINT_TAG 428B055E56302201C5C2CF4151EE21C1F6D83A047FCB3C6B2F8075DBB3B35333
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.math.BigDecimal;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class TraceableConfigCreateRequestDTO extends RequestDTO {

    private String operationCode;
    private String workOrder;
    private String partNumber;
    private String serialNumber;
    private String businessUnit;
    private BigDecimal quantity;
    private String lotCode;
    private String dateCode;
    private String heatCode;
    private String traceCode;
    private String receiverNumber;
    private String useTraceableBom;
    private boolean usePickList;
    private boolean configText;

    public TraceableConfigCreateRequestDTO () {
    }

    public String getOperationCode () {
        return operationCode;
    }

    public void setOperationCode ( String operationCode ) {
        this.operationCode = operationCode;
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

    public String getSerialNumber () {
        return serialNumber;
    }

    public void setSerialNumber ( String serialNumber ) {
        this.serialNumber = serialNumber;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public BigDecimal getQuantity () {
        return quantity;
    }

    public void setQuantity ( BigDecimal quantity ) {
        this.quantity = quantity;
    }

    public String getLotCode () {
        return lotCode;
    }

    public void setLotCode ( String lotCode ) {
        this.lotCode = lotCode;
    }

    public String getDateCode () {
        return dateCode;
    }

    public void setDateCode ( String dateCode ) {
        this.dateCode = dateCode;
    }

    public String getHeatCode () {
        return heatCode;
    }

    public void setHeatCode ( String heatCode ) {
        this.heatCode = heatCode;
    }

    public String getTraceCode () {
        return traceCode;
    }

    public void setTraceCode ( String traceCode ) {
        this.traceCode = traceCode;
    }

    public String getReceiverNumber () {
        return receiverNumber;
    }

    public void setReceiverNumber ( String receiverNumber ) {
        this.receiverNumber = receiverNumber;
    }

    public String getUseTraceableBom () {
        return useTraceableBom;
    }

    public void setUseTraceableBom ( String useTraceableBom ) {
        this.useTraceableBom = useTraceableBom;
    }

    public boolean isUsePickList () {
        return usePickList;
    }

    public void setUsePickList ( boolean usePickList ) {
        this.usePickList = usePickList;
    }

    public boolean isConfigText () {
        return configText;
    }

    public void setConfigText ( boolean configText ) {
        this.configText = configText;
    }

    @Override
    protected StringBuffer validateMsg () {
        StringBuffer message = null;
        if ( StringUtils.isEmpty( operationCode ) ) {
            message = addMessage(message, "\nOperation Code : " );
            message.append( operationCode );
        }
        if ( StringUtils.isEmpty( workOrder ) ) {
            message = addMessage( message, "\nWork Order : " );
            message.append( workOrder );
        }
        if ( StringUtils.isEmpty( partNumber ) ) {
            message= addMessage( message, "\nPart Number : " );
            message.append( partNumber );
        }
        if ( StringUtils.isEmpty( serialNumber ) ) {
            message = addMessage( message, "\nSerial Number : " );
            message.append( serialNumber );
        }
        return message;
    }

}
