CREATE TABLE pets (
    id_pet INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(50) NOT NULL,
    especie VARCHAR(50),
    raca VARCHAR(100),
    sexo CHAR(1) CHECK (sexo IN ('M','F')),
    data_nascimento DATE,
    
    id_dono INT NOT NULL,
    CONSTRAINT fk_pets_dono FOREIGN KEY (id_dono)
        REFERENCES donos(id_dono)
        ON DELETE CASCADE
);
