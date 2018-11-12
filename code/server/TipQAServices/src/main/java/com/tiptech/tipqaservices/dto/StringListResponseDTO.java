// LINT_TAG 38502DE8098AFF85628940ADE7DB2172868F6136297E9940A68BD48B081D8CC3
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class StringListResponseDTO extends BaseDTO {

    private List<String> list;

    public StringListResponseDTO() {
    }

    public List<String> getList() {
        return list;
    }

    public void setList(List<String> list) {
        this.list = list;
    }

}
