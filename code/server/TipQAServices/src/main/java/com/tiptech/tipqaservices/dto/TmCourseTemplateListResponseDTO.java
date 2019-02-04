// LINT_TAG 99704F688F1A420895DD06C30BFB568760CC89F5998F53C7E32DE16C7C86B76
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class TmCourseTemplateListResponseDTO extends BaseDTO{
    private List<TmCourseTemplates> tmCourseTemplateList;

    public List<TmCourseTemplates> getTmCourseTemplateList() {
        return tmCourseTemplateList;
    }

    public void setTmCourseTemplateList(List<TmCourseTemplates> tmCourseTemplateList) {
        this.tmCourseTemplateList = tmCourseTemplateList;
    }
    
    
}
