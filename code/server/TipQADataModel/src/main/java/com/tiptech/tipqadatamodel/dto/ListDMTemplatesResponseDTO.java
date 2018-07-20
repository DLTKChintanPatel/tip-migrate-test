package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author tab
 */
public class ListDMTemplatesResponseDTO extends BaseDTO {
    
    private List<DMTemplateDTO> dmTemplateList;

    public List<DMTemplateDTO> getDmTemplateList() {
        return dmTemplateList;
    }

    public void setDmTemplateList(List<DMTemplateDTO> dmTemplateList) {
        this.dmTemplateList = dmTemplateList;
    }
}
