import { Controller, Get, Post, Put, Delete } from '@nestjs/common';

@Controller('categorias')
export class CategoriasController {
   
    @Get()
    findAll(){
        return "Obtener todas las categorias";
    }


@Post()
create(){
    return "Crea categoria";
}

@Put(':id')
update(){
    return "Actualizar categoria";
}

@Delete(':id')
remove(){
    return "Eliminar categoria";
}
}
