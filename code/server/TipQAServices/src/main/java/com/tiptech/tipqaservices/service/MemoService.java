package com.tiptech.tipqaservices.service;

import com.habarisoft.scroogexhtml.ScroogeXHTML;
import com.habarisoft.scroogexhtml.converter.DocumentType;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.io.IOException;
import java.io.InputStream;
import java.io.StringWriter;
import static java.util.Objects.isNull;
import javax.swing.text.Document;
import javax.swing.text.rtf.RTFEditorKit;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.io.IOUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "MemoService")
@Scope("singleton")
public class MemoService {

    final static Logger logger = LogManager.getLogger(MemoService.class);

    @Autowired
    private MemosDAO memosDAO;

    public MemoResponseDTO getMemoText(MemoRequestDTO req, String businessUnit) {
        logger.debug("Getting memo text.");
        return getMemoText(req, businessUnit, false);
    }
    
    public MemoResponseDTO getMemoTextAudit(MemoRequestDTO req, String businessUnit) {
        logger.debug("Getting memo text audit.");
        return getMemoTextAuditData(req, businessUnit);
    }

    public MemoResponseDTO getMemoText(MemoRequestDTO req, String businessUnit, boolean useHistory) {
        if (isNull(req)){
            throw new IllegalArgumentException(DebugUtility.objToString(req, MemoRequestDTO.class));
        }
     
        MemoTextIntfc memoTextIntfc = memosDAO.getMemoText(businessUnit, req.getModuleType(), req.getrStatus(), req.getMtsn(), useHistory);
        MemoResponseDTO memoResponseDTO = new MemoResponseDTO();
        

        if (memoTextIntfc != null && memoTextIntfc.getMemoText() != null) {
            InputStream in = null;
            try {
                BeanUtils.copyProperties(memoResponseDTO, memoTextIntfc);
                /**
                 * Changing the code below to convert RTF to plain text. This
                 * change is required till the RTF display is fixed. TODO !!! :
                 * Remove the RTF Editor Kit usage as soon as we have a way to
                 * display the RTF text. Do check out the rtfToHtml method below
                 * - it does spit out html code.
                 */
                in = memoTextIntfc.getMemoText().getAsciiStream();

                RTFEditorKit rtfParser = new RTFEditorKit();
                Document document = rtfParser.createDefaultDocument();
                rtfParser.read(in, document, 0);
                String text = document.getText(0, document.getLength());
                if (text.length() == 0) {
                    StringWriter w = new StringWriter();
                    IOUtils.copy(memoTextIntfc.getMemoText().getCharacterStream(), w);
                    text = w.toString(); 
                }
                memoResponseDTO.setText(text);
                //
            } catch (Exception e) {
                // add error handling
                logger.error(e.getMessage(), e);
            } finally {
                if (in != null) {
                    try {
                        in.close();
                    } catch (IOException ex) {
                        logger.error(ex);
                    }
                }
            }
        }
        return memoResponseDTO;
    }
    
    public MemoResponseDTO getMemoHtml(MemoRequestDTO req, String businessUnit, boolean useHistory) {
        if (isNull(req)){
            throw new IllegalArgumentException(DebugUtility.objToString(req, MemoRequestDTO.class));
        }
        MemoTextIntfc memoTextIntfc = memosDAO.getMemoText(businessUnit, req.getModuleType(), req.getrStatus(), req.getMtsn(), useHistory);
        MemoResponseDTO memoResponseDTO = new MemoResponseDTO();
        
        if (memoTextIntfc != null && memoTextIntfc.getMemoText() != null) {
            InputStream in = null;
            try {
                BeanUtils.copyProperties(memoResponseDTO, memoTextIntfc);
                in = memoTextIntfc.getMemoText().getAsciiStream();
                String rtfText = IOUtils.toString(in, "UTF-8"); 
                if (rtfText.length() == 0) {
                    StringWriter w = new StringWriter();
                    IOUtils.copy(memoTextIntfc.getMemoText().getCharacterStream(), w);
                    rtfText = w.toString(); 
                }
                // create a converter instance
                ScroogeXHTML scrooge = new ScroogeXHTML();
                // configure conversion options
                scrooge.setAddOuterHTML(true);
                scrooge.setConvertTables(true);
                scrooge.setDocumentType(DocumentType.HTML5); 
                String htmlText = scrooge.convert(rtfText);
                memoResponseDTO.setText(htmlText);
            } catch (Exception e) {
                // add error handling
                logger.error(e.getMessage(), e);
            } finally {
                if (in != null) {
                    try {
                        in.close();
                    } catch (IOException ex) {
                        logger.error(ex);
                    }
                }
            }
        }
        return memoResponseDTO;
    }
    
    public MemoResponseDTO getMemoTextAuditData(MemoRequestDTO req, String businessUnit) {
        if (isNull(req)){
            throw new IllegalArgumentException(DebugUtility.objToString(req, MemoRequestDTO.class));
        }
        
        MemoTextIntfc memoTextIntfc = memosDAO.getMemoTextAuditData(businessUnit, req.getModuleType(), req.getrStatus(), req.getMtsn());
        MemoResponseDTO memoResponseDTO = new MemoResponseDTO();
        
        if (memoTextIntfc != null && memoTextIntfc.getMemoText() != null) {
            InputStream in = null;
            try {
                BeanUtils.copyProperties(memoResponseDTO, memoTextIntfc);
                /**
                 * Changing the code below to convert RTF to plain text. This
                 * change is required till the RTF display is fixed. TODO !!! :
                 * Remove the RTF Editor Kit usage as soon as we have a way to
                 * display the RTF text. Do check out the rtfToHtml method below
                 * - it does spit out html code.
                 */
                in = memoTextIntfc.getMemoText().getAsciiStream();

                RTFEditorKit rtfParser = new RTFEditorKit();
                Document document = rtfParser.createDefaultDocument();
                rtfParser.read(in, document, 0);
                String text = document.getText(0, document.getLength());
                if (text.length() == 0) {
                    StringWriter w = new StringWriter();
                    IOUtils.copy(memoTextIntfc.getMemoText().getCharacterStream(), w);
                    text = w.toString(); 
                }
                memoResponseDTO.setText(text);
                //
            } catch (Exception e) {
                // add error handling
                logger.error(e.getMessage(), e);
            } finally {
                if (in != null) {
                    try {
                        in.close();
                    } catch (IOException ex) {
                        logger.error(ex);
                    }
                }
            }
        }
        return memoResponseDTO;
    }
    
    /* POSSIBLE REMOVAL 
     * Referenced in comment in getMemoTextAuditData
     * Future use seems possible
    private static String rtfToHtml(Clob rtfText) {
        if (isNull(rtfText)){
            throw new IllegalArgumentException(DebugUtility.objToString(rtfText, Clob.class));
        }
        
        String htmlString = null;
        
        InputStream in = null;
        try {
            JEditorPane p = new JEditorPane();
            p.setContentType("text/rtf");
            EditorKit kitRtf = p.getEditorKitForContentType("text/rtf");
            in = rtfText.getAsciiStream();
            kitRtf.read(in, p.getDocument(), 0);
            kitRtf = null;
            
            EditorKit kitHtml = p.getEditorKitForContentType("text/html");
            Writer writer = new StringWriter();
            kitHtml.write(writer, p.getDocument(), 0, p.getDocument().getLength());
            
            htmlString = writer.toString();
        } catch (SQLException | IOException | BadLocationException e) {
            logger.error(e.getMessage(), e);
        } finally {
            if (in != null) {
                try {
                    in.close();
                } catch (IOException ex) {
                    logger.error(ex);
                }
            }
        }
        return htmlString;

    }
    */

    public long saveMemo(String moduleType, String businessUnit, String text, Long mtsn) {
        mtsn = memosDAO.updateMemo(moduleType, text, businessUnit, mtsn);
        return mtsn;
    }

    public MemoResponseDTO getMemoHistText(MemoRequestDTO request) throws Exception {
        if (isNull(request)){
            throw new IllegalArgumentException(DebugUtility.objToString(request, MemoRequestDTO.class));
        }
        
        MemoResponseDTO response = new MemoResponseDTO();
        if (request.getMtsn() < 1) {
            response.setText("");
        } else {
            String moduleType = request.getModuleType();
            String businessUnit = request.getBusinessUnit();
            long mtsn = request.getMtsn();
            //DAO expects null if empty.
            if ("".equals(moduleType)) {
                moduleType = null;
            }
            if ("".equals(businessUnit)) {
                businessUnit = null;
            }
            response.setText(memosDAO.getMemoHistText(moduleType, businessUnit, mtsn));
        }
        return response;
    }
}
