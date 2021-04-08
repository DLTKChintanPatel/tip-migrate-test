// LINT_TAG BD40F1958D53E0A52CCC2133BAC1A2AF8D8F0D9B95EACB735018869318DCE48C
package com.tiptech.tipqadatamodel.interfaces;

import java.sql.Blob;

/**
 *
 * @author Paul
 */
public interface CritAttach {
    
    public long getPk();

    public Blob getAttachment();

    public void setAttachment(Blob attachment);

    public long getAtRev();

    public void setAtRev(long atRev);

    public long getAtSn();

    public void setAtSn(long atSn);

    public String getBusinessUnit();

    public void setBusinessUnit(String businessUnit);

    public Long getDmsn();

    public void setDmsn(Long dmsn);

    public String getDmsnBusinessUnit();

    public void setDmsnBusinessUnit(String businessUnit);

    public String getDocRev();

    public void setDocRev(String docRev);

    public String getDocViewed();

    public void setDocViewed(String docViewed);

    public String getFilename();

    public void setFilename(String filename);

    public String getProprietary();

    public void setProprietary(String proprietary);

    public String getStoreDoc();

    public void setStoreDoc(String storeDoc);

    public String getStoreFile();

    public void setStoreFile(String storeFile);

    public Long getPage();

    public void setPage(Long page);
}
