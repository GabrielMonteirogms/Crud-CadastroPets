CREATE TABLE vacinacao (
    id_vacinacao int generated always as identity PRIMARY KEY,
    data_aplicacao DATE NOT NULL DEFAULT CURRENT_DATE,
    id_pet int not null,
    CONSTRAINT id_pet
        FOREIGN KEY (id_pet)
        REFERENCES pets(id_pet)
        ON DELETE CASCADE,

    id_vacina int not null,
    constraint id_vacina
    foreign key (id_vacina)
    references vacinas(id_vacina)    
    on delete cascade
);