// LINT_TAG 448F5E6D0728285FEB0A87F1FE3709F1A04ED6638905796FB2E8EC0A791DFA29
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import java.util.List;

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
