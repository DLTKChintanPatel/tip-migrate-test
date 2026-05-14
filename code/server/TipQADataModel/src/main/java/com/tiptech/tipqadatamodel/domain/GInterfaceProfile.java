// LINT_TAG 5C393C6AFD3267290CF68718F53E8BA982AA67B84118713345CB25A5964D52E4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.sql.Clob;
import java.util.Date;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author mob
 */
@Entity
@Table(name = "G_INTERFACE_PROFILE")
public class GInterfaceProfile extends DomainBase {

    @EmbeddedId
    private GInterfaceProfileId gInterfaceProfileId;
    //private long profileId;
    @Transient
    private String profileName;
    @Column(name = "MRP_TYPE", nullable = false, length = 20)
    private String mrpType;
    @Column(name = "MRP_VERSION", length = 50)
    private String mrpVersion;
    @Column(name = "INTERFACE_DB_TYPE", nullable = false, length = 20)
    private String interfaceDbType;
    @Column(name = "DB_CONN_URL", nullable = false, length = 250)
    private String dbConnUrl;
    @Column(name = "SCHEMA_NAME", length = 128)
    private String schemaName;
    @Column(name = "SCHEMA_PASSWORD", length = 128)
    private String schemaPassword;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Lob
    @Column(name = "ERP_PROPERTIES")
    private Clob erpProperties;
    @Transient
    private String erpPropertiesString;
    @Column(name = "TIME_ZONE_ID", nullable = false, length = 35)
    private String timeZoneId;
    @Column(name = "NOTIFI_TEMPLT", length = 100)
    private String notifiTemplt;

    public GInterfaceProfile() {
        this.gInterfaceProfileId = new GInterfaceProfileId();
    }

    public String getProfileName() {
        return profileName;
    }

    public void setProfileName(String profileName) {
        this.profileName = profileName;
        this.gInterfaceProfileId.setProfileName(profileName);
    }

    public String getMrpType() {
        return mrpType;
    }

    public void setMrpType(String mrpType) {
        this.mrpType = mrpType;
    }

    public String getMrpVersion() {
        return mrpVersion;
    }

    public void setMrpVersion(String mrpVersion) {
        this.mrpVersion = mrpVersion;
    }

    public String getInterfaceDbType() {
        return interfaceDbType;
    }

    public void setInterfaceDbType(String interfaceDbType) {
        this.interfaceDbType = interfaceDbType;
    }

    public String getDbConnUrl() {
        return dbConnUrl;
    }

    public void setDbConnUrl(String dbConnUrl) {
        this.dbConnUrl = dbConnUrl;
    }

    public String getSchemaName() {
        return schemaName;
    }

    public void setSchemaName(String schemaName) {
        this.schemaName = schemaName;
    }

    public String getSchemaPassword() {
        return schemaPassword;
    }

    public void setSchemaPassword(String schemaPassword) {
        this.schemaPassword = schemaPassword;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public Clob getErpProperties() {
        return erpProperties;
    }

    public void setErpProperties(Clob erpProperties) {
        this.erpProperties = erpProperties;
    }

    public String getErpPropertiesString() {
        return erpPropertiesString;
    }

    public void setErpPropertiesString(String erpPropertiesString) {
        this.erpPropertiesString = erpPropertiesString;
    }

    public String getTimeZoneId() {
        return timeZoneId;
    }

    public void setTimeZoneId(String timeZoneId) {
        this.timeZoneId = timeZoneId;
    }

    public String getNotifiTemplt() {
        return notifiTemplt;
    }

    public void setNotifiTemplt(String notifiTemplt) {
        this.notifiTemplt = notifiTemplt;
    }

    @Override
    public int hashCode() {
        int hash = 7;
        hash = 89 * hash + Objects.hashCode(this.profileName);
        hash = 89 * hash + Objects.hashCode(this.mrpType);
        hash = 89 * hash + Objects.hashCode(this.mrpVersion);
        hash = 89 * hash + Objects.hashCode(this.interfaceDbType);
        hash = 89 * hash + Objects.hashCode(this.dbConnUrl);
        hash = 89 * hash + Objects.hashCode(this.schemaName);
        hash = 89 * hash + Objects.hashCode(this.schemaPassword);
        hash = 89 * hash + Objects.hashCode(this.revisedBy);
        hash = 89 * hash + Objects.hashCode(this.dateRevised);
        return hash;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }
        if (obj == null) {
            return false;
        }
        if (getClass() != obj.getClass()) {
            return false;
        }
        final GInterfaceProfile other = (GInterfaceProfile) obj;
        if (!Objects.equals(this.mrpType, other.mrpType)) {
            return false;
        }
        if (!Objects.equals(this.mrpVersion, other.mrpVersion)) {
            return false;
        }
        if (!Objects.equals(this.interfaceDbType, other.interfaceDbType)) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return "GInterfaceProfile{" +
                "profileName='" + profileName + '\'' +
                ", mrpType='" + mrpType + '\'' +
                ", mrpVersion='" + mrpVersion + '\'' +
                ", interfaceDbType='" + interfaceDbType + '\'' +
                ", dbConnUrl='" + dbConnUrl + '\'' +
                ", schemaName='" + schemaName + '\'' +
                ", schemaPassword='" + schemaPassword + '\'' +
                ", revisedBy='" + revisedBy + '\'' +
                ", dateRevised=" + dateRevised +
                '}';
    }

    public GInterfaceProfileId getgInterfaceProfileId() {
        return gInterfaceProfileId;
    }

    public void setgInterfaceProfileId(GInterfaceProfileId gInterfaceProfileId) {
        this.gInterfaceProfileId = gInterfaceProfileId;
        this.profileName = this.gInterfaceProfileId.getProfileName();
    }
}