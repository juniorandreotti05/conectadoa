USE conectadoa_aula2;

INSERT INTO usuario (nome, email, senha_hash)
VALUES (
    'Voluntário Demo',
    'voluntario@exemplo.com',
    '$2b$10$pYPx2T4Q7r5aOyZTnI9uSemSFjE625dz2BPt31jkAn1XFLqpXP9x.'
)
ON DUPLICATE KEY UPDATE
    nome = VALUES(nome);
