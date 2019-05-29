// LINT_TAG 17AEB75B141E908D763688A60C25141D7E16515BB2B5D5F7633BAF874A065DC8
package com.tiptech.tipqadatamodel.domain;

import lombok.Getter;
import lombok.Setter;

import java.util.Date;


/**
 * @author touhid
 */
@Getter
@Setter
public class ServiceRegistry {
    private String id;
    private Date createdAt;
    private Date updatedAt;
}