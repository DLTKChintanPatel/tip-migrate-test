// LINT_TAG DEA36A4A219DDE261A11E2AE0473955B5722747BD9C378C0F79AF0E829CADFA1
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
