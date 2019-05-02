    /*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SerialNumberAssignmentsQueryResultListResponseDTO extends BaseDTO{
    private List<SerialNumberAssignmentsQueryResultObj> serialNumberAssignmentList;

    public List<SerialNumberAssignmentsQueryResultObj> getSerialNumberAssignmentList() {
        return serialNumberAssignmentList;
    }

    public void setSerialNumberAssignmentList(List<SerialNumberAssignmentsQueryResultObj> serialNumberAssignmentList) {
        this.serialNumberAssignmentList = serialNumberAssignmentList;
    }
    
}
