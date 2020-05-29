// LINT_TAG 1A585309B0BA7036301DE89394342B6FCBB6F1B2D6F04B26E6BC868CA898C8AE
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.domain.DmRepository;
import com.tiptech.tipqadatamodel.interfaces.CritAttach;
import fr.opensagres.poi.xwpf.converter.pdf.PdfConverter;
import fr.opensagres.poi.xwpf.converter.pdf.PdfOptions;
import org.apache.fop.apps.FOPException;
import org.apache.fop.apps.FOUserAgent;
import org.apache.fop.apps.Fop;
import org.apache.fop.apps.FopFactory;
import org.apache.fop.apps.MimeConstants;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.apache.pdfbox.pdmodel.graphics.image.LosslessFactory;
import org.apache.pdfbox.pdmodel.graphics.image.PDImageXObject;
import org.apache.pdfbox.util.Matrix;
import org.apache.poi.hwpf.HWPFDocument;
import org.apache.poi.hwpf.converter.WordToFoConverter;
import org.apache.poi.util.XMLHelper;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.imageio.ImageIO;
import javax.servlet.ServletContext;
import javax.xml.transform.OutputKeys;
import javax.xml.transform.Result;
import javax.xml.transform.Transformer;
import javax.xml.transform.TransformerException;
import javax.xml.transform.TransformerFactory;
import javax.xml.transform.dom.DOMSource;
import javax.xml.transform.sax.SAXResult;
import java.awt.geom.AffineTransform;
import java.awt.image.BufferedImage;
import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.List;

@Service(value = "ConversionUtility")
@Scope("singleton")
public class ConversionUtility {

    final static Logger logger = LogManager.getLogger(ConversionUtility.class);

    private static FopFactory fopFactory = null;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private ServletContext context;

    @Autowired
    private SessionFactory sessionFactory;

    private void initialize() {
        if (fopFactory == null) {
            String webAppContextPath = context.getRealPath("");
            String confPath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "fop.xconf";
            fopFactory = FopFactory.newInstance(new File(confPath).toURI());
        }
    }

    @Transactional
    public File AttachmentToPDF(CritAttach attach, String outPath) {

        initialize();

        Session session = sessionFactory.getCurrentSession();

        File outFile = null;
        try {
            // determine where it is actually located
            String fileName = null;
            Blob blob = null;

            if (attach.getDmsn() != null && attach.getDmsn() > 0) {
                // DM Document
                List<DmRepository> resultList = attachmentsDAO.getDMRepositoryByRev(session, attach.getDmsn(), attach.getDocRev(), attach.getDmsnBusinessUnit());
                if (resultList != null && !resultList.isEmpty()) {
                    DmRepository repo = resultList.get(0);
                    fileName = repo.getFilename();
                    blob = repo.getDocument();
                }
            } else {
                // Attach doc
                fileName = attach.getFilename();
                blob = attach.getAttachment();
            }

            if (blob != null && blob.length() > 0) {
                // this will get you the extension of the file (if it has one) or the full file name otherwise
                int lastIdx = fileName.lastIndexOf(".");
                String ext = fileName.substring(lastIdx + 1).toLowerCase();
                String base = fileName.substring(0, lastIdx);

                try (BufferedInputStream src = new BufferedInputStream(blob.getBinaryStream());) {

                    switch (ext) {
                        case "doc":
                            outFile = docToPdf(src, base);
                            break;
                        case "docx":
                            outFile = docxToPdf(src, base);
                            break;
                        case "jpg":
                        case "jpeg":
                        case "gif":
                        case "tif":
                        case "tiff":
                        case "png":
                            outFile = imageToPdf(src, base);
                            break;
                        case "pdf":
                            outFile = writeInputToOutput(src, base);
                            break;
                        default:
                            outFile = writeInputToOutput(src, base);
                            break;
                    }

                } catch (SQLException | IOException e) {
                    e.printStackTrace();
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return outFile;
    }

    public File writeInputToOutput(BufferedInputStream src, String path) throws IOException {
        File newFile = File.createTempFile(path, ".pdf");

        try (
                BufferedOutputStream out = new BufferedOutputStream(new FileOutputStream(newFile));
                ) {

            int b;
            while ((b = src.read()) != -1) {
                out.write(b);
            }

        } catch (IOException e) {
            e.printStackTrace();
        }
        return newFile;
    }

    public File docToPdf(BufferedInputStream src, String path) throws IOException {
        initialize();

        File newFile = File.createTempFile(path, ".pdf");

        FOUserAgent foUserAgent = fopFactory.newFOUserAgent();

        try (
                BufferedOutputStream out = new BufferedOutputStream(new FileOutputStream(newFile))
                ){

            HWPFDocument hwpfDocument = new HWPFDocument(src);

            WordToFoConverter wordToFoConverter = new WordToFoConverter(XMLHelper.newDocumentBuilder().newDocument());
            wordToFoConverter.processDocument(hwpfDocument);

            Fop fop = fopFactory.newFop(MimeConstants.MIME_PDF, foUserAgent, out);

            // Resulting SAX events (the generated FO) must be piped through to FOP
            Result res = new SAXResult(fop.getDefaultHandler());

            Transformer transformer = TransformerFactory.newInstance().newTransformer();
            transformer.setOutputProperty(OutputKeys.INDENT, "yes");
            transformer.transform(new DOMSource(wordToFoConverter.getDocument()), res);

        } catch (TransformerException | IOException | FOPException e) {
            e.printStackTrace();
        }

        return newFile;
    }

    public File docxToPdf(BufferedInputStream src, String path) throws IOException {

        File newFile = File.createTempFile(path, ".pdf");

        try (
                BufferedOutputStream out = new BufferedOutputStream(new FileOutputStream(newFile))
        ){

            XWPFDocument xwpfDocument = new XWPFDocument(src);
            PdfOptions options = PdfOptions.create();
            PdfConverter.getInstance().convert(xwpfDocument, out, options);

        } catch (IOException e) {
            e.printStackTrace();
        }

        return newFile;
    }

    public File imageToPdf(BufferedInputStream src, String path) throws IOException {

        File newFile = File.createTempFile(path, ".pdf");

        try (
                PDDocument doc = new PDDocument();
        ) {
            BufferedImage originalImage = ImageIO.read(src);

            PDPage page = new PDPage(PDRectangle.LETTER);
            doc.addPage(page);

            PDRectangle rect = page.getMediaBox();

            PDImageXObject pdImage = LosslessFactory.createFromImage(doc, originalImage);

            PDPageContentStream contents = new PDPageContentStream(doc, page);

            // image dimensions
            float width = pdImage.getWidth();
            float height = pdImage.getHeight();

            // page dimensions
            float pwidth = rect.getWidth();
            float pheight = rect.getHeight();

            float scale = 1;
            int rotate = 0;

            // determine orientation and scale factor, margin of 20
            if ((width + 40) > pwidth) {
                float res = (pwidth - 40) / width;
                if (res < scale) {
                    scale = res;
                }
            }
            if ((height + 40) > pheight) {
                float res = (pheight - 40) / height;
                if (res < scale) {
                    scale = res;
                }
            }

            // if we have to scale down, and we're wider than tall, go to landscape to maximize image
            if (scale < 1 && width > height){
                scale = 1;
                rotate = 270;
                if ( (width + 40) > pheight) {
                    float res = (pheight - 40) / width;
                    if (res < scale) {
                        scale = res;
                    }
                }
                if ( (height + 40) > pwidth) {
                    float res = (pwidth - 40) / height;
                    if (res < scale) {
                        scale = res;
                    }
                }
            }

            // Scaled width and height
            float shigh = height * scale;
            float swide = width * scale;

            // determine starting point on page to center image, you're dealing with the lower left corner of the image...
            float x;
            float y;
            if (rotate == 0) {
                x = ((pwidth - swide) / 2);
                y = ((pheight - shigh) / 2);
            } else {
                x = ((pwidth - shigh) / 2);
                y = pheight - ((pheight - swide) / 2);
            }

            // build the transform, translate, rotate, scale
            AffineTransform at = new AffineTransform();
            at.translate(x, y);
            if (rotate != 0) {
                at.rotate(Math.toRadians(rotate));
            }
            at.scale(swide, shigh);
            Matrix mat = new Matrix(at);

            // draw
            contents.drawImage(pdImage, mat);
            contents.close();

            doc.save(newFile);

        } catch (IOException e) {
            e.printStackTrace();
        }

        return newFile;
    }


}
