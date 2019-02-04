// LINT_TAG FFD69DEE26829F2610AA4579C58C31E34559143BE6397D9BCC5F4DCE4EC655C1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import java.util.List;
import org.springframework.stereotype.Service;

/**
 *
 * @author CSD5597
 */
@Service(value = "NativeQueryService")
public interface NativeQueryService {

    List forCustomQuerysFilter(boolean isTrueOrFalse, String filterParam, List<Object[]> resultList);
    
    void forCustomQuerysFilter(boolean isTrueOrFalse, String filterParam, List<Object[]> resultList, Integer targetElementIndex);


}
