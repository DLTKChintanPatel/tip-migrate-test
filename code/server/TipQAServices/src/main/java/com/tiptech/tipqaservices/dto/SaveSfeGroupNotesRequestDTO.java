// LINT_TAG D43C95A54AEDCDCE8BB721EC5328D3B78CED77A5D956453B393B490C07C8F3FC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroups;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class SaveSfeGroupNotesRequestDTO extends BaseRequestDTO {
    private List<SfeWorkOrderGroups> groupList;
    private String groupNoteText;

    public List<SfeWorkOrderGroups> getGroupList() {
        return groupList;
    }

    public void setGroupList(List<SfeWorkOrderGroups> groupList) {
        this.groupList = groupList;
    }

    public String getGroupNoteText() {
        return groupNoteText;
    }

    public void setGroupNoteText(String groupNoteText) {
        this.groupNoteText = groupNoteText;
    }
}
