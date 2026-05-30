import { connection } from "../db/sqldb.js";

async function createBlogSchema() {
    try {
        await connection.query(
            `
                CREATE TABLE IF NOT EXISTS blogs (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    urlSlug VARCHAR(255) NOT NULL UNIQUE,
                    createdBy INT NOT NULL,
                    updatedBy INT,
                    title VARCHAR(255) NOT NULL,
                    subText TEXT,
                    body TEXT,
                    attachments VARCHAR(255) DEFAULT '',
                    status ENUM('draft', 'scheduled', 'published') NOT NULL,
                    authorName VARCHAR(255) NOT NULL,
                    modifiedByAuthorName VARCHAR(255) NOT NULL,
                    showAuthor TINYINT(1) DEFAULT 0,
                    sentEmail TINYINT(1) DEFAULT 0,
                    publishAt TIMESTAMP DEFAULT NULL,
                    messageAt TIMESTAMP DEFAULT NULL,
                    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updatedAt TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (createdBy) REFERENCES users(id),
                    FOREIGN KEY (updatedBy) REFERENCES users(id)
                );
            `
        );
    } catch (err) {
        console.log(err);
    }
}

export { createBlogSchema };
