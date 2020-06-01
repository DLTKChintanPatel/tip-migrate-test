// LINT_TAG 7D55782EF8891576BD35104E37E97B0537EFF4648B1B2D805DE6C70A66FFEC14
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;


/**
 * @author touhid
 */
public class ServiceRegistry {
    private String id;
    private Date createdAt;
    private Date updatedAt;


    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public Date getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Date updatedAt) {
        this.updatedAt = updatedAt;
    }
}