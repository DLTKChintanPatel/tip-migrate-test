package com.tiptech.tipqaservices.dto;

import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class SerialAssignRequestDTO extends SerialBaseRequestDTO {

    private List<String> serialList;

    public SerialAssignRequestDTO () {
    }

    public List<String> getSerialList () {
        return serialList;
    }

    public void setSerialList ( List<String> serialList ) {
        this.serialList = serialList;
    }

    @Override
    protected StringBuffer validateMsg () {
        StringBuffer message = super.validateMsg();
        if ( serialList == null || serialList.size() == 0 ) {
            message = addMessage( message, "\nSerial Number List : " );
            message.append( serialList );
        }
        return message;
    }

}
