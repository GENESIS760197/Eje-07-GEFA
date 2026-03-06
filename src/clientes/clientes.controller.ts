import { Controller, Get, Post, Put, Delete } from '@nestjs/common';

@Controller('clientes')
export class ClientesController {

    @Get()
    findAll(){
        return "Obtener todas las categorias";
    }

    @Post()
    create(){
        return "Crear categoria";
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
