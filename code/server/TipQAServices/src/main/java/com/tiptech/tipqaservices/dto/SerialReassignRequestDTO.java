package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class SerialReassignRequestDTO extends SerialBaseRequestDTO {

    private List<GSerialAssign> reassignList;

    public SerialReassignRequestDTO () {
    }

    public List<GSerialAssign> getReassignList () {
        return reassignList;
    }

    public void setReassignList ( List<GSerialAssign> reassignList ) {
        this.reassignList = reassignList;
    }
    
    @Override
    protected StringBuffer validateMsg () {
        StringBuffer message = super.validateMsg();
        if ( reassignList == null || reassignList.isEmpty() ) {
            message = addMessage( message,  "\nReassign List : " );
            message.append( reassignList );
        }

        return message;
    }
}
