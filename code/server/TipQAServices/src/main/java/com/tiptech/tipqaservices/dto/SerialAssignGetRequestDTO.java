package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class SerialAssignGetRequestDTO extends RequestDTO {

    private String serialnum;
    private String partNumber;
    private String businessUnit;

    public SerialAssignGetRequestDTO () {
    }

    public String getSerialnum () {
        return serialnum;
    }

    public void setSerialnum ( String serialnum ) {
        this.serialnum = serialnum;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    @Override
    protected StringBuffer validateMsg () {
        StringBuffer message = null;
        if ( StringUtils.isEmpty( serialnum ) ) {
            message = addMessage( message, "\nSerial Number : " );
            message.append( serialnum );
        }
        if ( StringUtils.isEmpty( partNumber ) ) {
            message = addMessage( message, "\nPart Number : " );
            message.append( partNumber );
        }
        return message;
    }

}
