// LINT_TAG F771D255F3960CEDBD9DA20366CA401E1C475D102D128588B2F93C21ADEE4D63
package com.tiptech.tipqaservices.dto.helper;

import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;

import java.util.ArrayList;
import java.util.List;

public class AttachmentManager {

    private List<AttachmentResponseDTO> attachments;
    private List<String> nameList;

    public AttachmentManager() {
        attachments = new ArrayList<>();
        nameList = new ArrayList<>();
    }

    public void addAttachment(AttachmentResponseDTO attach) {
        String newName = attach.getFilename();
        String base = "";
        String ext = "";
        int idx = newName.lastIndexOf('.');
        if (idx > -1) {
            ext = newName.substring(idx + 1);
            base = newName.substring(0, idx);
        } else {
            base = newName;
        }
        int ver = 1;
        while ( nameList.contains(newName)) {
            // increment filename
            newName = base + "(" + Integer.toString(ver) + ")" + (ext.length() > 0 ? "." + ext : "");
            ver++;
        }
        attachments.add(attach);
        attach.setIndex(attachments.size() - 1);
        nameList.add(newName);
    }

    public String getNewName(int idx) {
        String result = null;
        if (idx < nameList.size()) {
            result = nameList.get(idx);
        }
        return result;
    }

    public AttachmentResponseDTO getAttachment(int idx) {
        AttachmentResponseDTO result = null;
        if (idx < attachments.size()) {
            result = attachments.get(idx);
        }
        return result;
    }
    
    public List<AttachmentResponseDTO> getAttachmentList() {
        return attachments;
    }

    public int size() {
        return nameList.size();
    }

}
