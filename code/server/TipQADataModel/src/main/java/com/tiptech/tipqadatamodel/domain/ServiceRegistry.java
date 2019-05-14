// LINT_TAG 7753889E6A2BE0AAFCE9F258BE1B07403CE95F9686F98560D26019D7D709C4FC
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