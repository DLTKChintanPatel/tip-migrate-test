// LINT_TAG CD32BF9436CC8630CAD37CDF3F80179C882DABA50BE9E5EAAEAD1A56DCA678E5
package com.tiptech.tipqadatamodel.domain;
// Generated Oct 27, 2015 7:59:27 AM by Hibernate Tools 4.3.1


import java.util.ArrayList;
import java.util.List;


public class CaLinkedDocumentsRequestDTO extends CaLinkedDocuments {
    private List<String> ncLetters = new ArrayList<String>();
    private String rStatus;

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public List<String> getNcLetters() {
        return ncLetters;
    }

    public void setNcLetters(List<String> ncLetters) {
        this.ncLetters = ncLetters;
    }
    }


