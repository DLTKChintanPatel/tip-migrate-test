// LINT_TAG BA753C3B245A9EB7DAB9D4C1F3613E0C2D8A913CAB01766D93861D00FC1A466F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.io.Serializable;


/**
 *
 * @author prashant
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public class SqlQueryCondition implements Serializable {
    
    @JsonProperty("columnValue")
    Long columnValue;
    
    @JsonProperty("operationValue")
    Long operationValue;
    
    @JsonProperty("criteriaValue")
    Long criteriaValue;
    
    
}
