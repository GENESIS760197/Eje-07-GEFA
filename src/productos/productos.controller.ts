import { Controller, Get, Post, Put, Delete } from '@nestjs/common';

@Controller('productos')
export class ProductosController {

    @Get()
    findAll(){
        return "Obtener todos los productos";
    }

    @Post()
    create(){
        return "Crear categoria";
    }

    @Put(';id')
    update(){
        return "Actualizar categoria";
    }

    @Delete(':id')
    remove(){
        return "Eliminar categoria";
    }
}
